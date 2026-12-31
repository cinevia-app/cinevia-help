#!/usr/bin/env node
// Do assistants find Cinevia by themselves? Asks fixed questions, most of them without the name, in fresh conversations that have
// nothing but web search, and counts where Cinevia turns up. Repeat it with the same questions to see a change; one run is a sample, not a proof.
//
//   node eval/discovery.mjs <out.jsonl> [--model sonnet] [--parallel 4]      needs the claude command line; costs tokens
//   node eval/discovery.mjs --sum <out.jsonl>
import { spawn } from "node:child_process";
import { appendFileSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const args = process.argv.slice(2);
const opt = (n, d) => { const i = args.indexOf(`--${n}`); return i < 0 ? d : args[i + 1]; };
const read = (f) => readFileSync(f, "utf8").split("\n").filter(Boolean);
const sum = (file) => {
  const all = read(file).map((l) => JSON.parse(l)), un = all.filter((x) => !x.id.startsWith("name-"));
  for (const x of all) console.log(`${x.id.padEnd(8)} seen in search: ${x.seen ? "yes" : "no "}  in the answer: ${x.answered ? "yes" : "no "}  ${x.searches} searches`);
  console.log(`without the name: found ${un.filter((x) => x.seen).length} of ${un.length}, named in the answer ${un.filter((x) => x.answered).length} of ${un.length}`);
};
if (args[0] === "--sum") { sum(args[1]); process.exit(); }
const out = args[0];
if (!out) { console.error("usage: discovery.mjs <out.jsonl> | --sum <out.jsonl>"); process.exit(2); }

const dir = mkdtempSync(join(tmpdir(), "discovery-"));   // empty: the model must not see any project
writeFileSync(join(dir, "none.json"), '{"mcpServers":{}}');
const queue = read(join(import.meta.dirname, "discovery.tsv")).map((l) => l.split("\t"));
const ask = ([id, lang, question]) => new Promise((done) => {
  const p = spawn("claude", ["-p", "--model", opt("model", "sonnet"), "--strict-mcp-config", "--mcp-config", join(dir, "none.json"), "--setting-sources", "project",
    "--no-session-persistence", "--tools", "WebSearch,WebFetch", "--allowedTools", "WebSearch,WebFetch", "--output-format", "stream-json", "--verbose"], { cwd: dir, stdio: ["pipe", "pipe", "ignore"] });
  let raw = "";
  const timer = setTimeout(() => p.kill(), 300_000);
  p.stdout.on("data", (d) => (raw += d));
  p.on("close", () => {
    clearTimeout(timer);
    let answer = "", seen = false, searches = 0;
    for (const l of raw.split("\n").filter(Boolean)) {
      let m; try { m = JSON.parse(l); } catch { continue; }
      for (const c of Array.isArray(m.message?.content) ? m.message.content : []) {
        if (c.type === "tool_use" && c.name === "WebSearch") searches++;
        if (c.type === "tool_result" && /cinevia-app|id6846833034|juergenkoller\.software[^\s"]*cinevia/i.test(JSON.stringify(c.content))) seen = true;
      }
      if (m.type === "result") answer = m.result ?? "";
    }
    if (answer) appendFileSync(out, JSON.stringify({ id, lang, question, day: new Date().toISOString().slice(0, 10), model: opt("model", "sonnet"), seen, answered: /cinevia/i.test(answer.replace(question, "")), searches, answer }) + "\n");
    else console.error(`${id}: no answer`);
    done();
  });
  p.stdin.end(question);
});
await Promise.all(Array.from({ length: Number(opt("parallel", 4)) }, async () => { while (queue.length) await ask(queue.shift()); }));
sum(out);
