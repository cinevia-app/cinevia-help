import { knowledge } from "./knowledge.js";

export interface Release { version: string; date?: string; url: string; notes?: string; live: boolean }
type Fetch = typeof fetch;

const HOURS = 3_600_000;
const cache = new Map<string, { at: number; value: Release }>();

/** Newest published versions, asked at most every six hours; without network the state of the knowledge base. */
export async function latest(component: "server" | "setup" | "app", now = Date.now(), get: Fetch = fetch): Promise<Release> {
  const old = cache.get(component);
  if (old && now - old.at < (old.value.live ? 6 * HOURS : HOURS / 12)) return old.value;
  const f = knowledge.facts as Record<string, string>;
  let value: Release;
  try {
    if (component === "app") {
      const r = await get("https://itunes.apple.com/lookup?id=6846833034&country=de", { signal: AbortSignal.timeout(4000) });
      const a = ((await r.json()) as { results: Array<Record<string, string>> }).results[0];
      value = { version: a.version, date: a.currentVersionReleaseDate?.slice(0, 10), url: f.appStore, notes: a.releaseNotes, live: true };
    } else {
      const repo = component === "server" ? "cinevia" : "cinevia-setup";
      const r = await get(`https://api.github.com/repos/cinevia-app/${repo}/releases/latest`,
        { signal: AbortSignal.timeout(4000), headers: { "User-Agent": "cinevia-help", Accept: "application/vnd.github+json" } });
      if (!r.ok) throw new Error(String(r.status));
      const j = (await r.json()) as { tag_name: string; published_at: string; html_url: string; body?: string };
      value = { version: j.tag_name.replace(/^v/, ""), date: j.published_at.slice(0, 10), url: j.html_url, notes: j.body, live: true };
    }
    if (!/^\d+(\.\d+)*/.test(value.version ?? "")) throw new Error("no version");
  } catch {
    value = old?.value ?? { version: f[`${component}Version`], url: component === "app" ? f.appStore : f[`${component}Releases`], live: false };
  }
  cache.set(component, { at: now, value });
  return value;
}

export function forget(): void { cache.clear(); }
