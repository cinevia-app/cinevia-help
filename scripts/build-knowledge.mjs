#!/usr/bin/env node
// Reads knowledge/<section>.en.md and .de.md and writes src/generated/knowledge.json for every consumer
// (this server, cinevia-setup, the home server, website). Fails on anything half finished.
//
// Format of an entry:
//   ## <id> | <title>
//   ? question | other wording | keyword
//   @ source, source            (English file only: where the statement was checked)
//   > https://link | https://link
//   text in Markdown, {{fact}} from knowledge/facts.json
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dir = join(root, "knowledge");
const facts = JSON.parse(readFileSync(join(dir, "facts.json"), "utf8"));
const sections = JSON.parse(readFileSync(join(dir, "sections.json"), "utf8"));
const errors = [];
const used = new Set();

function fill(text, lang, where) {
  return text.replace(/\{\{(\w+)\}\}/g, (_, key) => {
    const v = facts[key];
    if (v === undefined) { errors.push(`${where}: unknown fact ${key}`); return ""; }
    used.add(key);
    return typeof v === "object" ? v[lang] : String(v);
  });
}

function parse(section, lang) {
  const file = `${section}.${lang}.md`;
  const out = [];
  for (const block of readFileSync(join(dir, file), "utf8").split(/^## /m).slice(1)) {
    const lines = block.split("\n");
    const [id, title] = lines[0].split(" | ").map((s) => s?.trim());
    const e = { id, title, questions: [], sources: [], links: [], text: "" };
    const body = [];
    for (const l of lines.slice(1)) {
      if (!body.length && l.startsWith("? ")) e.questions.push(...l.slice(2).split(" | ").map((s) => s.trim()));
      else if (!body.length && l.startsWith("@ ")) e.sources.push(...l.slice(2).split(", ").map((s) => s.trim()));
      else if (!body.length && l.startsWith("> ")) e.links.push(...l.slice(2).split(" | ").map((s) => fill(s.trim(), lang, `${file} ${id}`)));
      else if (body.length || l.trim()) body.push(l);
    }
    e.title = fill(title ?? "", lang, `${file} ${id}`);
    e.text = fill(body.join("\n").trim(), lang, `${file} ${id}`);
    const where = `${file} ${id}`;
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(id)) errors.push(`${where}: bad id`);
    if (!e.title) errors.push(`${where}: no title`);
    if (!e.questions.length) errors.push(`${where}: no question`);
    if (!e.text) errors.push(`${where}: no text`);
    if (e.text.length > 2600) errors.push(`${where}: ${e.text.length} characters, at most 2600`);
    if (lang === "en" && !e.sources.length) errors.push(`${where}: no source`);
    for (const l of e.links) if (!l.startsWith("https://")) errors.push(`${where}: link ${l}`);
    out.push(e);
  }
  return out;
}

const entries = [];
const seen = new Set();
for (const s of Object.keys(sections)) {
  const en = parse(s, "en"), de = parse(s, "de");
  const deById = new Map(de.map((e) => [e.id, e]));
  for (const e of en) {
    if (seen.has(e.id)) errors.push(`${s}: ${e.id} twice`);
    seen.add(e.id);
    const d = deById.get(e.id);
    if (!d) { errors.push(`${s}: ${e.id} missing in German`); continue; }
    deById.delete(e.id);
    entries.push({ id: e.id, section: s, sources: e.sources,
      en: { title: e.title, questions: e.questions, text: e.text, links: e.links },
      de: { title: d.title, questions: d.questions, text: d.text, links: d.links.length ? d.links : e.links } });
  }
  for (const id of deById.keys()) errors.push(`${s}: ${id} missing in English`);
}
for (const f of readdirSync(dir)) {
  const m = /^(.+)\.(en|de)\.md$/.exec(f);
  if (m && !(m[1] in sections)) errors.push(`${f}: section not in sections.json`);
}
// [[id]] refers to another entry
for (const e of entries) for (const l of ["en", "de"]) for (const m of e[l].text.matchAll(/\[\[([a-z0-9-]+)\]\]/g)) {
  if (!seen.has(m[1])) errors.push(`${e.id} (${l}): refers to unknown entry ${m[1]}`);
}
for (const k of Object.keys(facts)) if (!used.has(k) && !k.startsWith("_")) console.warn(`note: fact ${k} is not used`);
if (errors.length) { console.error(errors.join("\n")); process.exit(1); }
mkdirSync(join(root, "src/generated"), { recursive: true });
writeFileSync(join(root, "src/generated/knowledge.json"), JSON.stringify({ facts, sections, entries }, null, 1) + "\n");
console.log(`${entries.length} entries in ${Object.keys(sections).length} sections, English and German`);
