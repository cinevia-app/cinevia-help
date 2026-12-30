import type { Language } from "../constants.js";
import { type Release, latest } from "../versions.js";
import { tr } from "../locales.js";

export const PARTS = ["server", "app", "setup"] as const;
type Part = (typeof PARTS)[number];

export function compare(a: string, b: string): number {
  const n = (s: string) => s.replace(/^v/, "").split(/[-+ ]/)[0].split(".").map((x) => Number(x) || 0);
  const x = n(a), y = n(b);
  for (let i = 0; i < Math.max(x.length, y.length); i++) if ((x[i] ?? 0) !== (y[i] ?? 0)) return (x[i] ?? 0) < (y[i] ?? 0) ? -1 : 1;
  return 0;
}

export async function latestVersion(part: Part | undefined, installed: string | undefined, lang: Language,
  ask: (p: Part) => Promise<Release> = latest): Promise<string> {
  const out: string[] = [];
  for (const p of part ? [part] : PARTS) {
    const r = await ask(p);
    out.push(tr(lang, "version.line", { name: tr(lang, `version.${p}`), version: r.version, date: r.date ? tr(lang, "version.date", { date: r.date }) : "", url: r.url }));
    if (!r.live) out.push(tr(lang, "version.offline"));
    if (part && installed) {
      const c = compare(installed, r.version);
      out.push(tr(lang, c < 0 ? "version.old" : c > 0 ? "version.newer" : "version.same", { installed, topic: p === "app" ? "app-update" : "update-server" }));
    }
    if (part && r.notes) out.push(`${tr(lang, "version.notes")}\n${r.notes.slice(0, 1500)}${r.notes.length > 1500 ? " …" : ""}`);
  }
  return out.join("\n\n");
}
