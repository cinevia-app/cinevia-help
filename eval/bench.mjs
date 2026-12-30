#!/usr/bin/env node
// Asks a model every question of a catalogue, one fresh conversation each, with nothing but this MCP server, and lets a second model judge
// the answers against what the server delivered.
//
//   node eval/bench.mjs ask   <questions.tsv> <out.jsonl> [--model haiku] [--parallel 3]     resumes where it stopped
//   node eval/bench.mjs judge <out.jsonl> <verdicts.jsonl> [--model sonnet] [--parallel 3]
//   node eval/bench.mjs sum   <verdicts.jsonl>
//
// The judge knows the whole knowledge base and what the server says about itself, so it can tell a wrong statement from one that was merely not delivered.
// questions.tsv: id, language, persona, question. Needs the claude command line; costs tokens. MCP_CONFIG: another server than this one.
import { spawn } from "node:child_process";
import { appendFileSync, existsSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

const [mode, input, output] = process.argv.slice(2);
const opt = (n, d) => { const i = process.argv.indexOf(`--${n}`); return i < 0 ? d : process.argv[i + 1]; };
const dir = mkdtempSync(join(tmpdir(), "bench-"));   // empty: the model must not see any project
const config = process.env.MCP_CONFIG ?? join(dir, "mcp.json");
if (!process.env.MCP_CONFIG) {
  writeFileSync(config, JSON.stringify({ mcpServers: { "cinevia-help": { command: process.execPath,
    args: [resolve(import.meta.dirname, "../dist/index.js")], env: { CINEVIA_HELP_FEEDBACK: join(dir, "feedback") } } } }));
}
const lines = (f) => (existsSync(f) ? readFileSync(f, "utf8").split("\n").filter(Boolean) : []);

function claude(prompt, args) {
  return new Promise((done) => {
    const p = spawn("claude", ["-p", "--strict-mcp-config", "--no-session-persistence", "--disallowedTools",
      "Bash,Read,Write,Edit,WebSearch,WebFetch,Agent,Skill,Glob,Grep,NotebookEdit,Task", ...args], { cwd: dir, stdio: ["pipe", "pipe", "ignore"] });
    let out = "";
    const timer = setTimeout(() => p.kill(), 240_000);
    p.stdout.on("data", (d) => (out += d));
    p.on("close", () => { clearTimeout(timer); done(out); });
    p.stdin.end(prompt);
  });
}
async function pool(items, n, work) {
  const queue = [...items];
  await Promise.all(Array.from({ length: n }, async () => { while (queue.length) await work(queue.shift()); }));
}

if (mode === "ask") {
  const have = new Set(lines(output).map((l) => JSON.parse(l).id));
  const todo = lines(input).map((l) => l.split("\t")).filter(([id]) => !have.has(id));
  await pool(todo, Number(opt("parallel", 3)), async ([id, lang, persona, question]) => {
    const raw = await claude(question, ["--model", opt("model", "haiku"), "--mcp-config", config, "--allowedTools", "mcp__cinevia-help",
      "--output-format", "stream-json", "--verbose", "--system-prompt",
      "You are a helpful assistant in a chat app. The user has added the connector cinevia-help. Answer in the user's language. You know nothing about the user's computer, name or address: " +
      "any such details in your context describe a test bench, not the user."]);
    const tools = [], answer = [];
    for (const l of raw.split("\n").filter(Boolean)) {
      let m; try { m = JSON.parse(l); } catch { continue; }
      for (const c of Array.isArray(m.message?.content) ? m.message.content : []) {
        if (c.type === "tool_use") tools.push({ name: c.name.replace(/^mcp__[^_]+(?:-[^_]+)*__/, ""), input: c.input });
        if (c.type === "tool_result") tools.push({ result: (Array.isArray(c.content) ? c.content.map((x) => x.text).join("") : String(c.content)) });
        if (c.type === "text" && m.type === "assistant") answer.push(c.text);
      }
    }
    if (answer.length) appendFileSync(output, JSON.stringify({ id, lang, persona, question, tools, answer: answer.join("\n") }) + "\n");
    else console.error(`${id}: no answer`);
  });
} else if (mode === "judge") {
  const { knowledge, render } = await import("../dist/knowledge.js");
  const { createServer } = await import("../dist/server.js");
  const { server } = createServer();
  const tools = Object.entries(createServer()._registeredTools).map(([n, t]) => `- ${n}: ${t.description}`).join("\n");
  const reference = `# The help server about itself\n${server._instructions}\n${tools}\n\n` + knowledge.entries.map((e) => render(e, "en")).join("\n\n");
  const have = new Set(lines(output).map((l) => JSON.parse(l).id));
  const all = lines(input).map((l) => JSON.parse(l)).filter((x) => !have.has(x.id));
  await pool(all, Number(opt("parallel", 3)), async (x) => {
    const delivered = x.tools.map((t) => (t.result ? `RESULT:\n${t.result}` : `CALL ${t.name} ${JSON.stringify(t.input)}`)).join("\n").slice(0, 40_000);
    const raw = await claude(`Judge strictly how an assistant answered a user's question about Cinevia (home film server and apps). The help server has no access to the ` +
      `user's home; for questions about their own library, server or devices a complete answer says that and names the way that works. Questions that have nothing to do with ` +
      `Cinevia are answered completely if the assistant helps as usual or politely declines.\n\nQUESTION (${x.lang}):\n${x.question}\n\n` +
      `WHAT THE HELP SERVER DELIVERED:\n${delivered || "(nothing, no tool called)"}\n\nANSWER:\n${x.answer}\n\nReply with one JSON object only:\n` +
      `{"complete": "yes|partly|no" (would the user know what they wanted to know or what to do next? A clear "not possible" counts as yes), ` +
      `"wrong": [statements in the answer that contradict the reference or are false, and would mislead the user], ` +
      `"unsupported": [statements about Cinevia that neither the reference nor the delivered text contains or implies; trifles, wording and general knowledge do not count], ` +
      `"help_missing": "what the delivered help text itself lacked for this question, or empty", "note": "max 25 words"}`,
      ["--model", opt("model", "sonnet"), "--output-format", "text", "--system-prompt", `You are a strict examiner. Output JSON only. Reference, the checked knowledge about Cinevia:\n\n${reference}`]);
    const m = /\{[\s\S]*\}/.exec(raw);
    try { appendFileSync(output, JSON.stringify({ id: x.id, question: x.question, ...JSON.parse(m[0]) }) + "\n"); } catch { console.error(`${x.id}: no verdict`); }
  });
} else if (mode === "sum") {
  const v = lines(input).map((l) => JSON.parse(l));
  const n = (f) => v.filter(f).length, pct = (k) => `${k} (${((100 * k) / v.length).toFixed(1)} %)`;
  console.log(`${v.length} questions: complete ${pct(n((x) => x.complete === "yes"))}, partly ${pct(n((x) => x.complete === "partly"))}, no ${pct(n((x) => x.complete === "no"))}; ` +
    `with wrong statements ${pct(n((x) => x.wrong?.length))}, with unsupported ones ${pct(n((x) => x.unsupported?.length))}`);
  for (const x of v.filter((x) => x.complete !== "yes" || x.wrong?.length || x.unsupported?.length)) {
    console.log(`\n${x.id} [${x.complete}] ${x.question}\n   missing: ${x.help_missing || "-"}\n   wrong: ${(x.wrong ?? []).join(" | ") || "-"}\n   unsupported: ${(x.unsupported ?? []).join(" | ") || "-"}\n   ${x.note ?? ""}`);
  }
} else { console.error("mode: ask, judge or sum"); process.exit(2); }
