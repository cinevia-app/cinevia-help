import { randomInt } from "node:crypto";
import { mkdir, readdir, rename, stat, unlink, writeFile } from "node:fs/promises";
import { join } from "node:path";
import type { Language } from "./constants.js";

export const KINDS = ["bug", "wish", "praise", "question", "gave_up"] as const;
export const COMPONENTS = ["server", "app", "setup", "discs", "help", "website", "other"] as const;

export interface Feedback {
  kind: (typeof KINDS)[number];
  component: (typeof COMPONENTS)[number];
  text: string;
  version?: string;
  contact?: string;
  language: Language;
}

export class FeedbackError extends Error {
  constructor(public code: "secret" | "limit" | "full" | "off") { super(code); }
}

/** Things that must never be sent, even if the user agreed without noticing them. */
export function containsSecret(s: string): boolean {
  return /\bmh1_[\w-]{6,}|\b(ghp|gho|glpat|sk)[-_][\w-]{16,}|-----BEGIN [A-Z ]*PRIVATE KEY-----|\bBearer\s+[\w.-]{16,}/i.test(s);
}

/**
 * Accepted feedback becomes one file in a folder. A job on the inside fetches it and opens a confidential issue
 * (scripts/import-feedback.mjs): this public machine holds no credentials for anything.
 * No address and no conversation is stored, only the fields the user saw.
 */
export class FeedbackBox {
  private byNetwork = new Map<string, number[]>();
  private today = { day: "", count: 0 };
  constructor(private folder: string | undefined, private perNetwork = 100, private perDay = 300, private atMostFiles = 5000) {}

  get open(): boolean { return this.folder !== undefined; }

  /** Drops networks whose last message is older than a day. */
  forget(t = Date.now()): void {
    for (const [n, l] of this.byNetwork) if (l.every((x) => t - x > 86_400_000)) this.byNetwork.delete(n);
  }

  /** Nothing stays longer than a year, also if nobody fetches it (promised in the privacy policy). */
  async tidy(t = Date.now()): Promise<void> {
    if (!this.folder) return;
    for (const f of await readdir(this.folder).catch(() => [] as string[])) {
      if (!/^CV-[A-Z2-9]{6}\.json(\.part)?$/.test(f)) continue;
      const path = join(this.folder, f), s = await stat(path).catch(() => undefined);
      if (s && t - s.mtimeMs > 365 * 86_400_000) await unlink(path).catch(() => undefined);
    }
  }

  async accept(f: Feedback, network: string, now = new Date()): Promise<string> {
    if (!this.folder) throw new FeedbackError("off");
    if (containsSecret([f.text, f.contact, f.version].join("\n"))) throw new FeedbackError("secret");
    const day = now.toISOString().slice(0, 10), t = now.getTime();
    if (this.today.day !== day) this.today = { day, count: 0 };
    this.forget(t);
    const mine = (this.byNetwork.get(network) ?? []).filter((x) => t - x <= 86_400_000);
    if (mine.length >= this.perNetwork || this.today.count >= this.perDay) throw new FeedbackError("limit");
    await mkdir(this.folder, { recursive: true, mode: 0o700 });
    if ((await readdir(this.folder)).length >= this.atMostFiles) throw new FeedbackError("full");
    // No characters that are easily confused, so a person can read the number aloud
    const alphabet = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
    const number = "CV-" + Array.from({ length: 6 }, () => alphabet[randomInt(alphabet.length)]).join("");
    const path = join(this.folder, `${number}.json`);
    // Only the known fields; the day is enough
    const { kind, component, text, version, contact, language } = f;
    await writeFile(path + ".part", JSON.stringify({ number, day, kind, component, text, version, contact, language }, null, 1), { mode: 0o600 });
    await rename(path + ".part", path);
    this.byNetwork.set(network, [...mine, t]);
    this.today.count += 1;
    return number;
  }
}
