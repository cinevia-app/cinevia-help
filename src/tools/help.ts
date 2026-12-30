import type { Language } from "../constants.js";
import { type Entry, entry, inSection, knowledge, render } from "../knowledge.js";
import { search } from "../search.js";
import { tr } from "../locales.js";

const line = (e: Entry, lang: Language) => `- ${e.id}: ${e[lang].title}`;
/** Title and first sentence: enough to see whether the topic is worth reading. */
export const teaser = (e: Entry, lang: Language) => {
  const first = e[lang].text.split("\n").find((l) => /^[*A-Z\u00c4\u00d6\u00dc]/.test(l)) ?? "";
  const plain = first.replace(/\*\*/g, "").replace(/\s*\(?\[\[[^\]]*\]\]\)?/g, "");
  const short = (plain.match(/^.{20,170}?[.!?](?=\s|$)/)?.[0] ?? plain.slice(0, 170)).trim();
  return `${line(e, lang)}${short ? `. ${short}` : ""}`;
};
const contacts = knowledge.facts as Record<string, string>;

export function searchHelp(question: string, lang: Language): string {
  let hits = search(question, lang, 6);
  // The question may be in the other language than the answer
  const other = search(question, lang === "de" ? "en" : "de", 6);
  if ((other[0]?.coverage ?? 0) > (hits[0]?.coverage ?? 0) + 0.2) hits = other;
  const best = hits[0];
  if (!best || best.coverage < 0.25) return `${tr(lang, "search.none", contacts)}\n\n${tr(lang, "search.basics", contacts)}`;
  const rest = hits.slice(1).filter((h) => h.score > best.score * 0.25);
  // The next ones in full as well if they come close: saves a second call, and assistants rarely follow a mere list
  const unsure = best.coverage < 0.5;
  const parts = [...(unsure ? [tr(lang, "search.unsure")] : []), render(best.entry, lang)];
  while (rest[0] && parts.length < 3 && rest[0].score > best.score * (unsure ? 0.7 : 0.55)) parts.push(render(rest.shift()!.entry, lang));
  if (rest.length) parts.push(`${tr(lang, "search.more")}\n${rest.slice(0, 5).map((h) => teaser(h.entry, lang)).join("\n")}`);
  parts.push(tr(lang, "search.basics", contacts));
  return parts.join("\n\n---\n\n");
}

export function topicList(lang: Language, only?: string): string {
  return [`# ${tr(lang, "topic.list")}`, ...Object.entries(knowledge.sections).filter(([s]) => !only || s === only)
    .map(([s, name]) => `**${name[lang]}** (${s})\n${inSection(s).map((e) => line(e, lang)).join("\n")}`)].join("\n\n");
}

export function getTopic(id: string | undefined, lang: Language): { text: string; found: boolean } {
  if (!id) return { text: topicList(lang), found: true };
  const e = entry(id);
  if (e) return { text: render(e, lang), found: true };
  if (id in knowledge.sections) return { text: topicList(lang, id), found: true };
  const near = search(id.replace(/[-_]/g, " "), lang, 5).map((h) => line(h.entry, lang)).join("\n");
  return { text: `${tr(lang, "topic.unknown", { id: id.slice(0, 60) })}\n${near || topicList(lang)}`, found: false };
}
