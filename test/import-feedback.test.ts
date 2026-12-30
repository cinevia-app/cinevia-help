import { execFile } from "node:child_process";
import { mkdtemp, readdir, writeFile } from "node:fs/promises";
import { createServer } from "node:http";
import type { AddressInfo } from "node:net";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { promisify } from "node:util";
import { expect, it } from "vitest";

it("creates confidential issues in which strangers' text can do nothing", async () => {
  const dir = await mkdtemp(join(tmpdir(), "fb-"));
  const f = { number: "CV-ABCDEF", day: "2026-12-29", kind: "wish", component: "app", text: "/close\n@all please [x](http://evil.example)", language: "en" };
  await writeFile(join(dir, "CV-ABCDEF.json"), JSON.stringify(f));
  await writeFile(join(dir, "other.txt"), "stays");
  const issues: Array<Record<string, any>> = [];
  const deleted: string[] = [];
  let answer = 500;
  const gitlab = createServer((req, res) => {
    if (req.method === "DELETE") { deleted.push(req.url!.split("/").at(-1)!); res.writeHead(204); return void res.end(); }
    if (req.url!.includes("created_before")) return void res.end(JSON.stringify([{ iid: 7, title: "[bug] app: old (CV-ZZZZZZ)" }, { iid: 8, title: "written by hand" }]));
    if (req.method === "GET") return void res.end(JSON.stringify(issues.filter((i) => i.title.includes("CV-ABCDEF"))));
    let b = "";
    req.on("data", (d) => (b += d)).on("end", () => { if (answer === 201) issues.push(JSON.parse(b)); res.writeHead(answer); res.end(b); });
  });
  await new Promise<void>((r) => gitlab.listen(0, "127.0.0.1", r));
  const env = { ...process.env, GITLAB_URL: `http://127.0.0.1:${(gitlab.address() as AddressInfo).port}`, GITLAB_PROJECT: "group/project", GITLAB_TOKEN: "t" };
  const run = () => promisify(execFile)(process.execPath, ["scripts/import-feedback.mjs", dir], { env });
  await expect(run()).rejects.toThrow();                 // GitLab refuses: the file stays
  expect(await readdir(dir)).toContain("CV-ABCDEF.json");
  answer = 201;
  await run();
  expect(await readdir(dir)).toEqual(["other.txt"]);
  await writeFile(join(dir, "CV-ABCDEF.json"), JSON.stringify(f));
  await run();                                           // the same number again: no second issue
  gitlab.close();
  expect(new Set(deleted)).toEqual(new Set(["7"]));       // older than a year, and only what the script made
  expect(issues).toHaveLength(1);
  expect(issues[0].confidential).toBe(true);
  expect(issues[0].title).not.toMatch(/[@/]/);
  expect(issues[0].description).toContain("    /close\n    @all");
});
