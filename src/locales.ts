import { knowledge } from "./knowledge.js";
import type { Language } from "./constants.js";
import en from "./locales/en.js";
import de from "./locales/de.js";

export type Key = keyof typeof en;
const texts: Record<Language, Record<Key, string>> = { en, de };

export function tr(lang: Language, key: Key, values: Record<string, string | number> = {}): string {
  const price = knowledge.facts.price as string | Record<Language, string>;
  const own: Record<string, string> = { price: typeof price === "string" ? price : price[lang], count: String(knowledge.entries.length) };
  return texts[lang][key].replace(/\{(\w+)\}/g, (m, k: string) => (k in own ? own[k]! : k in values ? String(values[k]) : m));
}
