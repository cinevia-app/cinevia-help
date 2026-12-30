import type { Language } from "../constants.js";
import { entry, knowledge, render } from "../knowledge.js";
import { type Hit, search } from "../search.js";
import { tr } from "../locales.js";
import { teaser } from "./help.js";

/** Messages of the server, the installer, the system and the app that name the cause by themselves. */
const SIGNS: Array<[RegExp, string]> = [
  [/exec format error|could not be found.*service|\.service could not be found|docker\.sock|curl: (command )?not found|curl.*command not found|spawn git|start request repeated/i, "linux-start-messages"],
  [/emergency mode|mount error ?\(13\)|file watchers|not observable|bad superblock|wrong fs type/i, "linux-disk-messages"],
  [/dependency failed for/i, "disk-late"],
  [/ERR_CERT|not private|nicht privat|nicht sicher/i, "first-access"],
  [/address already in use|EADDRINUSE|bind.*(8443|in use)/i, "port-in-use"],
  [/unknown (key|configuration)|configuration\.json.*(invalid|unknown|error)|invalid json/i, "service-does-not-start"],
  [/armv7l|armv6l|32[- ]?bit/i, "pi-os"],
  [/no space left|disk full|space_low/i, "disk-full"],
  [/EACCES.*\/data\b|permission denied.*\/data\b|\/data\b.*permission denied|lock server\.lock/i, "docker-data"],
  [/malformed|not a database|SQLite: /i, "damaged-catalog"],
  [/invalid data found when processing/i, "failed-jobs"],
  [/failed to open disc/i, "disc-not-opened"],
  [/playback failed|wiedergabe (ist )?fehlgeschlagen/i, "playback-failed"],
  [/permission denied(?!.*docker)|file_unreadable|EACCES|not readable/i, "folder-unreadable"],
  [/SELF_SIGNED|self[- ]signed|unable to verify the first certificate|certificate verify failed|UNABLE_TO_VERIFY/i, "certificate-refused"],
  [/\.local.*(not known|not found|could not be resolved)|could not resolve host.*\.local|NXDOMAIN/i, "web-unreachable"],
  [/connection refused|ECONNREFUSED|ERR_CONNECTION/i, "web-unreachable"],
  [/mount.*(wrong fs|unknown filesystem|can't find)|x-systemd\.device-timeout/i, "mount-disk"],
  [/source.*(does not exist|not reachable|unreachable)|source_unreachable/i, "all-films-gone"],
  [/failed to start|status=1\/FAILURE|start request repeated/i, "service-does-not-start"],
  [/ffmpeg.*not found|converter_without_tool|tesseract.*not found/i, "failed-jobs"],
  [/disc_encrypted|image is encrypted|abbild ist verschl/i, "not-playable"],
  [/under-?voltage|throttled=0x[1-9a-f]/i, "playback-stops"],
  [/\b(429|too many wrong codes|pairing_locked)\b/i, "code-rejected"],
  [/not playable on this device|nicht abspielbar/i, "not-playable"],
  [/already set up|schon eingerichtet/i, "lost-access"],
  [/checksum|SHA256.*(mismatch|FAILED)|did NOT match/i, "install-failed"],
];
/** Sections with instructions for faults come first in the search; the others are not left out. */
const FAULTS = new Set(["problems", "playback", "devices", "operation", "setup", "library", "away", "profiles", "assistant"]);
const weight = (h: Hit) => h.score * (h.entry.section === "problems" ? 1.3 : FAULTS.has(h.entry.section) ? 1 : 0.75);

export function troubleshoot(problem: string, output: string | undefined, lang: Language): string {
  const signs = [...new Set(SIGNS.filter(([r]) => r.test(`${problem}\n${output ?? ""}`)).map(([, id]) => id))];
  const hits = [search(problem, lang, 10), search(problem, lang === "de" ? "en" : "de", 10)]
    .sort((a, b) => (b[0]?.coverage ?? 0) - (a[0]?.coverage ?? 0))[0]!
    .filter((h) => h.coverage >= 0.34).sort((a, b) => weight(b) - weight(a));
  const ids = [...new Set([...signs, ...hits.map((h) => h.entry.id)])], shown = ids.slice(0, 2), more = ids.slice(2, 7);
  const report = tr(lang, "trouble.report"), basics = tr(lang, "search.basics", knowledge.facts as Record<string, string>);
  if (!ids.length) return [tr(lang, "trouble.ask"), report, basics].join("\n\n");
  return [signs.length ? tr(lang, "trouble.found") : "", ...shown.map((id) => render(entry(id)!, lang)), tr(lang, "trouble.steps"),
    more.length ? `${tr(lang, "search.more")}\n${more.map((id) => teaser(entry(id)!, lang)).join("\n")}` : "", report, basics]
    .filter(Boolean).join("\n\n");
}

export const signTopics = SIGNS.map(([, id]) => id).filter((id) => !knowledge.entries.some((e) => e.id === id));
