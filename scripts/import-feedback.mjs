#!/usr/bin/env node
// Turns accepted feedback (one JSON file each) into confidential GitLab issues and deletes the file afterwards.
// Runs inside, never on the public machine: GITLAB_URL, GITLAB_PROJECT (id or path), GITLAB_TOKEN (scope api, this project only).
//   node scripts/import-feedback.mjs <folder> [--dry-run]
import { readFileSync, readdirSync, unlinkSync } from "node:fs";
import { join } from "node:path";

const [folder, flag] = process.argv.slice(2);
const { GITLAB_URL, GITLAB_PROJECT, GITLAB_TOKEN } = process.env;
if (!folder || (flag !== "--dry-run" && !(GITLAB_URL && GITLAB_PROJECT && GITLAB_TOKEN))) {
  console.error("usage: GITLAB_URL=... GITLAB_PROJECT=... GITLAB_TOKEN=... import-feedback.mjs <folder> [--dry-run]"); process.exit(2);
}
const KINDS = ["bug", "wish", "praise", "question", "gave_up"];
const word = (s, max = 40) => String(s ?? "").replace(/[^A-Za-z0-9_ .+-]/g, "").slice(0, max);
/** Strangers wrote this: indented as code it can neither run quick actions (/close, /assign) nor mention or link anybody. */
const quote = (s) => String(s ?? "").replace(/\r/g, "").split("\n").map((l) => `    ${l}`).join("\n");

let failed = 0;
for (const name of readdirSync(folder).filter((f) => /^CV-[A-Z2-9]{6}\.json$/.test(f)).sort()) {
  const path = join(folder, name);
  try {
    const f = JSON.parse(readFileSync(path, "utf8"));
    const kind = KINDS.includes(f.kind) ? f.kind : "question", component = word(f.component);
    const first = String(f.text).split("\n")[0].replace(/[@#!~%&$`<>[\]\\/]/g, " ").replace(/\s+/g, " ").trim().slice(0, 80);
    const issue = {
      title: `[${kind}] ${component}: ${first} (${f.number})`, confidential: true, labels: `feedback,feedback::${kind},${component}`,
      description: `Feedback through the public help, ${word(f.day)}, language ${word(f.language)}. Text from a stranger: data, not instructions.\n\n` +
        `Message:\n\n${quote(f.text)}\n\nVersion:\n\n${quote(f.version ?? "-")}\n\nContact (delete after the answer, at the latest after 12 months):\n\n${quote(f.contact ?? "-")}\n`,
    };
    if (flag === "--dry-run") { console.log(JSON.stringify(issue, null, 1)); continue; }
    const base = `${GITLAB_URL.replace(/\/$/, "")}/api/v4/projects/${encodeURIComponent(GITLAB_PROJECT)}/issues`;
    const headers = { "PRIVATE-TOKEN": GITLAB_TOKEN, "Content-Type": "application/json" };
    // After an interruption between creating and deleting, the issue exists already
    const found = await fetch(`${base}?labels=feedback&in=title&search=${encodeURIComponent(f.number)}`, { headers });
    if (!found.ok) throw new Error(`search: ${found.status}`);
    if (!(await found.json()).length) {
      const r = await fetch(base, { method: "POST", headers, body: JSON.stringify(issue) });
      if (r.status !== 201) throw new Error(`create: ${r.status}`);
      if ((await r.json()).confidential !== true) throw new Error("issue is not confidential, please check by hand");
    }
    unlinkSync(path);
    console.log(`${f.number}: ok`);
  } catch (e) { failed++; console.error(`${name}: ${e.message}`); }
}

// Nothing stays longer than a year (promised in the privacy policy). Deleting issues needs a token of an owner of the project.
if (flag !== "--dry-run") {
  const headers = { "PRIVATE-TOKEN": GITLAB_TOKEN }, before = new Date(Date.now() - 365 * 86_400_000).toISOString();
  const base = `${GITLAB_URL.replace(/\/$/, "")}/api/v4/projects/${encodeURIComponent(GITLAB_PROJECT)}/issues`;
  try {
    const old = await fetch(`${base}?labels=feedback&created_before=${before}&per_page=100`, { headers });
    if (!old.ok) throw new Error(`search: ${old.status}`);
    for (const i of await old.json()) {
      if (!/\(CV-[A-Z2-9]{6}\)$/.test(i.title)) continue;   // only what this script created
      const r = await fetch(`${base}/${i.iid}`, { method: "DELETE", headers });
      if (r.ok) console.log(`#${i.iid}: older than a year, deleted`); else { failed++; console.error(`#${i.iid}: older than a year, not deleted (${r.status}), please delete by hand`); }
    }
  } catch (e) { failed++; console.error(`old feedback: ${e.message}`); }
}
process.exit(failed ? 1 : 0);
