// Which topic does each question of the catalogue get, without any model? node eval/retrieval.mjs <catalogue.txt> [lang]
import { readFileSync } from "node:fs";
import { search } from "../dist/search.js";
const [file, lang = "de"] = process.argv.slice(2);
for (const q of readFileSync(file, "utf8").split("\n").filter((l) => l && !l.startsWith("#"))) {
  const h = search(q, lang, 3);
  console.log(`${(h[0]?.coverage ?? 0).toFixed(2)} ${(h[0]?.score ?? 0).toFixed(0).padStart(4)}  ${q}  ->  ${h.map((x) => x.entry.id).join(", ")}`);
}
