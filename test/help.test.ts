import { mkdtemp, readFile, readdir } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import type { AddressInfo } from "node:net";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StreamableHTTPClientTransport } from "@modelcontextprotocol/sdk/client/streamableHttp.js";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { FeedbackBox, FeedbackError, containsSecret } from "../src/feedback.js";
import { RateLimit, httpServer } from "../src/http.js";
import { knowledge, render } from "../src/knowledge.js";
import { search } from "../src/search.js";
import { TOOL_NAMES } from "../src/server.js";
import { STEPS, TARGETS, setupGuide } from "../src/tools/guide.js";
import { recommendHardware } from "../src/tools/hardware.js";
import { searchHelp } from "../src/tools/help.js";
import { signTopics, troubleshoot } from "../src/tools/troubleshoot.js";
import { latestVersion } from "../src/tools/version.js";
import { compare, forget, latest } from "../src/versions.js";

describe("knowledge", () => {
  it("finds every topic by each of its own questions", () => {
    const missed: string[] = [];
    for (const e of knowledge.entries) for (const l of ["en", "de"] as const) for (const q of e[l].questions) {
      if (q.split(" ").length < 4) continue;
      if (!search(q, l, 3).some((h) => h.entry.id === e.id)) missed.push(`${l} ${e.id}: ${q}`);
    }
    expect(missed).toEqual([]);
  });
  it("renders without leftovers", () => {
    for (const e of knowledge.entries) for (const l of ["en", "de"] as const) expect(render(e, l)).not.toMatch(/\{\{|\[\[|undefined/);
  });
  it("says openly when it does not know", () => {
    expect(searchHelp("What is the capital of Mongolia", "en")).toContain("nothing on this");
  });
  it("understands a question in the other language", () => {
    expect(searchHelp("Wie kopple ich mein Apple TV", "en")).toContain("# Pairing an Apple TV");
  });
});

describe("tools", () => {
  it("calculates storage", () => {
    const r = recommendHardware({ blurays: 200, dvds: 100 }, "en");
    expect(r).toContain("between 5.4 TB and 10.8 TB");
    expect(r).toContain("**14 TB**");
    expect(recommendHardware({ uhds: 400 }, "de")).toContain("mehrere verteilen");
  });
  it("has every step for every machine", () => {
    for (const s of STEPS) for (const m of TARGETS) for (const l of ["en", "de"] as const) expect(setupGuide(s, m, l).length).toBeGreaterThan(150);
  });
  it("recognises messages", () => {
    expect(signTopics).toEqual([]);
    expect(troubleshoot("server does not start", "bind: Address already in use", "en")).toContain("# Port 8443 is in use");
    expect(troubleshoot("Es kommt kein Ton", undefined, "de")).toContain("# Kein Ton");
    expect(troubleshoot("xyzzy", undefined, "en")).toContain("Not clear yet");
  });
  it("compares versions and survives without network", async () => {
    expect(compare("2.1.0", "2.10")).toBe(-1);
    expect(compare("1.0", "1.0.0")).toBe(0);
    forget();
    const off = (() => Promise.reject(new Error("off"))) as unknown as typeof fetch;
    const r = await latest("server", 0, off);
    expect(r).toMatchObject({ live: false, version: knowledge.facts.serverVersion });
    expect(await latestVersion("server", "2.0.0", "en", async () => r)).toContain("is older");
    forget();
  });
});

describe("the first contact", () => {
  it("answers requests to set up everything with the quick start", () => {
    const asked: Array<[string, "de" | "en"]> = [
      ["Kannst du mir Cinevia komplett einrichten, App auf dem iPhone installieren und den Server?", "de"],
      ["Richte mir Cinevia bitte ein", "de"], ["Installier mir das alles auf dem Raspberry Pi und meinem Apple TV", "de"],
      ["Kannst du das für mich installieren?", "de"], ["Wie fange ich an?", "de"],
      ["Can you set up Cinevia for me, the server and the app on my phone?", "en"], ["Install Cinevia on my Raspberry Pi", "en"],
      ["Please do the whole installation for me", "en"], ["How do I get started?", "en"],
    ];
    const wrong = asked.filter(([q, l]) => search(q, l, 1)[0]?.entry.id !== "quick-start").map(([q, l]) => `${q}: ${search(q, l, 3).map((h) => h.entry.id).join(", ")}`);
    expect(wrong).toEqual([]);
  });
  it("says where the assistant's reach ends", () => {
    for (const l of ["en", "de"] as const) {
      const t = render(knowledge.entries.find((e) => e.id === "quick-start")!, l);
      for (const s of ["App Store", "cinevia-setup", "cinevia-help.juergenkoller.software/mcp", "ssh-key"]) expect(t).toContain(s);
      expect(setupGuide("overview", "pi", l)).toContain("quick-start");
    }
  });
  it("does not believe an outdated answer of the App Store", async () => {
    const store = (version: string) => (async (u: string) => { asked.push(u); return { json: async () => ({ results: [{ version }] }) }; }) as unknown as typeof fetch;
    const asked: string[] = [];
    forget();
    expect(await latest("app", 0, store("1.0"))).toMatchObject({ version: knowledge.facts.appVersion, live: false });
    forget();
    expect(await latest("app", 7_200_000, store("99.1"))).toMatchObject({ version: "99.1", live: true });
    expect(new Set(asked).size).toBe(2);
    forget();
  });
});

describe("feedback", () => {
  const f = { kind: "wish", component: "app", text: "An app for Android, please", language: "en" } as const;
  it("stores only the approved fields and limits the number", async () => {
    const dir = await mkdtemp(join(tmpdir(), "help-")), box = new FeedbackBox(dir, 2);
    const number = await box.accept(f, "192.0.2");
    expect(number).toMatch(/^CV-[A-Z2-9]{6}$/);
    const stored = await readFile(join(dir, `${number}.json`), "utf8");
    expect(stored).not.toContain("192.0.2");
    expect(Object.keys(JSON.parse(stored)).sort()).toEqual(["component", "day", "kind", "language", "number", "text"]);
    await box.accept(f, "192.0.2");
    await expect(box.accept(f, "192.0.2")).rejects.toThrow(FeedbackError);
    await box.accept(f, "198.51.100");
    expect((await readdir(dir)).length).toBe(3);
  });
  it("refuses secrets", () => {
    expect(containsSecret("my token mh1_abcdefgh12")).toBe(true);
    expect(containsSecret("the token does not work")).toBe(false);
  });
});

it("deletes feedback after a year", async () => {
  const { readdir, utimes, writeFile } = await import("node:fs/promises");
  const dir = await mkdtemp(join(tmpdir(), "help-")), old = new Date(Date.now() - 366 * 86_400_000);
  for (const n of ["CV-AAAAAA.json", "CV-BBBBBB.json", "other.json"]) await writeFile(join(dir, n), "{}");
  await utimes(join(dir, "CV-AAAAAA.json"), old, old);
  await utimes(join(dir, "other.json"), old, old);
  await new FeedbackBox(dir).tidy();
  expect((await readdir(dir)).sort()).toEqual(["CV-BBBBBB.json", "other.json"]);
});

describe("over HTTP", () => {
  let dir: string, url: string, client: Client;
  const server = { current: undefined as ReturnType<typeof httpServer> | undefined };
  beforeAll(async () => {
    dir = await mkdtemp(join(tmpdir(), "help-"));
    server.current = httpServer({ feedback: new FeedbackBox(dir) });
    await new Promise<void>((r) => server.current!.listen(0, "127.0.0.1", r));
    url = `http://127.0.0.1:${(server.current.address() as AddressInfo).port}`;
    client = new Client({ name: "test", version: "1" });
    await client.connect(new StreamableHTTPClientTransport(new URL(`${url}/mcp`)));
  });
  afterAll(async () => { await client.close(); server.current?.close(); });
  const call = async (name: string, args: Record<string, unknown>) => {
    const r = await client.callTool({ name, arguments: args });
    return { text: (r.content as Array<{ text: string }>)[0].text, isError: r.isError };
  };

  it("offers the tools with everything the directories ask for", async () => {
    const { tools } = await client.listTools();
    expect(tools.map((t) => t.name)).toEqual([...TOOL_NAMES]);
    for (const t of tools) {
      expect(t.title).toBeTruthy();
      expect(t.annotations?.title).toBe(t.title);
      for (const h of ["readOnlyHint", "destructiveHint", "openWorldHint"] as const) expect(typeof t.annotations?.[h]).toBe("boolean");
      expect(t.description).not.toMatch(/€|\$|price|buy|best /i);
    }
  });
  it("answers", async () => {
    expect((await call("search_help", { query: "Which Raspberry Pi do I need?" })).text).toContain("Raspberry Pi 5");
    expect((await call("get_topic", { topic: "nope" })).isError).toBe(true);
  });
  it("sends feedback only after the yes", async () => {
    const f = { kind: "wish", component: "app", text: "Please make an app for Android" };
    expect((await call("send_feedback", f)).text).toContain("NOT sent yet");
    expect(await readdir(dir)).toEqual([]);
    expect((await call("send_feedback", { ...f, confirmed: true })).text).toMatch(/CV-[A-Z2-9]{6}/);
    expect((await readdir(dir)).length).toBe(1);
  });
  it("refuses other paths, methods, broken and large bodies", async () => {
    expect((await fetch(`${url}/x`)).status).toBe(404);
    expect((await fetch(`${url}/mcp`)).status).toBe(405);
    expect((await fetch(`${url}/mcp`, { method: "POST", body: "{" })).status).toBe(400);
    expect((await fetch(`${url}/mcp`, { method: "POST", body: "x".repeat(70_000) })).status).toBe(413);
    expect((await fetch(`${url}/health`)).status).toBe(200);
  });
  it("limits requests per network", () => {
    const l = new RateLimit(2, 60);
    expect([l.allow("a", 0), l.allow("a", 0), l.allow("a", 0), l.allow("b", 0), l.allow("a", 1000)]).toEqual([true, true, false, true, true]);
    l.forget(500_000);
    expect(l.size).toBe(0);
  });

  it("finds the topics that were missing in the third measurement", async () => {
    const { search } = await import("../src/search.js");
    const asked: Array<[string, "de" | "en", string]> = [
      ["Ich habe ca. 1100 Discs. Haelt Cinevia so eine Bibliothek aus oder wird das zaeh?", "de", "large-library"],
      ["What ports does the server listen on? I need to open them in ufw.", "en", "ports"],
      ["Container keeps restarting with EACCES: permission denied, mkdir '/data/cache'", "en", "docker-data"],
      ["Der Apple TV zeigt einen Code an, aber wo muss ich den eingeben?", "de", "which-code"],
      ["installed it. web page won't load. fix.", "en", "web-unreachable"],
      ["meine dateien heissen alle sowas wie TITLE_t00.mkv. muss ich die jetzt alle von hand umbenennen??", "de", "makemkv-names"],
      ["sqlite error database disk image is malformed after a power cut. is everything gone?", "en", "damaged-catalog"],
      ["Ich habe mein Admin-Passwort vergessen. Wie setze ich es zurueck?", "de", "lost-access"],
      ["Seit gestern hoere ich nur Musik und Effekte, keine Stimmen.", "de", "voices-missing"],
    ];
    const wrong = asked.filter(([q, l, id]) => !search(q, l, 2).some((h) => h.entry.id === id)).map(([q, l]) => `${q}: ${search(q, l, 3).map((h) => h.entry.id).join(", ")}`);
    expect(wrong).toEqual([]);
  });

  it("puts no unresolved value into any text", async () => {
    const all = [await call("search_help", { query: "What does Cinevia cost?" }), await call("troubleshoot", { problem: "Playback failed" }), await call("recommend_hardware", { dvds: 1 })];
    for (const r of all) expect(JSON.stringify(r)).not.toMatch(/\[object|undefined|\{\w+\}|between 0\.0/);
    expect(client.getInstructions()).toContain("4.99 once");
  });
});
