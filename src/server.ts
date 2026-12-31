import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { LANGUAGES, type Language, VERSION } from "./constants.js";
import { COMPONENTS, FeedbackBox, FeedbackError, KINDS, containsSecret } from "./feedback.js";
import { knowledge } from "./knowledge.js";
import { tr } from "./locales.js";
import { STEPS, TARGETS, setupGuide } from "./tools/guide.js";
import { MACHINES, recommendHardware } from "./tools/hardware.js";
import { getTopic, searchHelp } from "./tools/help.js";
import { troubleshoot } from "./tools/troubleshoot.js";
import { PARTS, latestVersion } from "./tools/version.js";

export interface Dependencies { feedback?: FeedbackBox; network?: string; versions?: Parameters<typeof latestVersion>[3] }

export const TOOL_NAMES = ["search_help", "get_topic", "recommend_hardware", "setup_guide", "troubleshoot", "latest_version", "send_feedback"] as const;

const language = z.enum(LANGUAGES).default("en").describe("Language of the answer: en or de");
const count = z.number().int().min(0).max(100_000).optional();
const READ = { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false } as const;
const text = (s: string, isError = false) => ({ content: [{ type: "text" as const, text: s }], ...(isError ? { isError } : {}) });

export function createServer(deps: Dependencies = {}): McpServer {
  const box = deps.feedback ?? new FeedbackBox(undefined);
  const contacts = knowledge.facts as Record<string, string>;
  const server = new McpServer({ name: "cinevia-help", title: "Cinevia Help", version: VERSION, websiteUrl: contacts.website }, {
    instructions: "Help for Cinevia: a free, open source server for a small computer at home (Linux or Docker), and apps for Apple TV, iPhone, iPad and Mac " +
      `(${(knowledge.facts.price as Record<Language, string>).en} once) that play the user's own films and series. It is no streaming service and brings no content. ` +
      "If the user wants Cinevia installed or set up, asks what you can do for them, or does not know where to start, read get_topic quick-start first: it says what you can do yourself and what only the user can. " +
      "For questions about Cinevia, its setup, the machine it runs on, discs and files, error messages, copying law or contact, look the answer up here (search_help, or troubleshoot " +
      "for problems) instead of answering from memory. State about Cinevia only what the topics say: keep their conditions and limits, add no features, figures or guarantees, " +
      "and mark general knowledge as such. If the answer needs a topic that is only referred to, read it with get_topic. If nothing fits, search once more in other words, then say so. This help has no access to the user's own server, library or devices, " +
      "and does not know their computer; ask, or let them connect the assistant with their own server (topic connect-assistant). " +
      `Reaching a person: ${contacts.support}, or send_feedback after the user has approved the text.`,
  });

  server.registerTool("search_help", {
    title: "Search the Cinevia help",
    description: "Answers a question about Cinevia: what it is, costs, hardware, app, installation, pairing, discs and files, library, playback, operation, " +
      "watching away from home, profiles, privacy, assistants, contact. Returns the closest topic in full and lists related ones; says so if there is none.",
    inputSchema: { query: z.string().min(2).max(500).describe("The question, best in the user's own words, in English or German, without personal data"), language },
    annotations: { title: "Search the Cinevia help", ...READ },
  }, async (a) => text(searchHelp(a.query, a.language)));

  server.registerTool("get_topic", {
    title: "Read a help topic",
    description: "Returns one topic of the Cinevia help by its id, or the list of all topics (no id) or of one section.",
    inputSchema: { topic: z.string().max(60).optional().describe("Topic id such as pair or first-scan, or a section such as discs; empty: all topics"), language },
    annotations: { title: "Read a help topic", ...READ },
  }, async (a) => { const r = getTopic(a.topic, a.language); return text(r.text, !r.found); });

  server.registerTool("recommend_hardware", {
    title: "Recommend hardware",
    description: "Recommends server, disk size, network, playback device and disc drives for a collection. All values are optional.",
    inputSchema: {
      dvds: count.describe("Number of DVDs"), blurays: count.describe("Number of Blu-rays"),
      uhds: count.describe("Number of 4K UHD discs"), hddvds: count.describe("Number of HD DVDs"),
      machine: z.enum(MACHINES).optional().describe("Machine already there that could be the server"),
      apple_device: z.boolean().optional().describe("Is there an Apple TV, iPhone, iPad or Mac to watch on?"),
      away: z.boolean().optional().describe("Also watch away from home?"), language,
    },
    annotations: { title: "Recommend hardware", ...READ },
  }, async ({ language: l, ...w }) => text(recommendHardware(w, l)));

  server.registerTool("setup_guide", {
    title: "Guide through the setup",
    description: "Leads from the bare machine to the first film in six steps; returns one step with commands. Changes nothing by itself. For a first overview of who does what: get_topic quick-start.",
    inputSchema: {
      step: z.enum(STEPS).default("overview").describe("Step; overview lists them"),
      machine: z.enum(TARGETS).default("pi").describe("pi = Raspberry Pi, linux = Debian or Ubuntu, docker = NAS or other machine with Docker"), language,
    },
    annotations: { title: "Guide through the setup", ...READ },
  }, async (a) => text(setupGuide(a.step, a.machine, a.language)));

  server.registerTool("troubleshoot", {
    title: "Solve a problem",
    description: "Finds causes and steps for a problem with Cinevia from a description and, if available, an error message or log lines. Recognises typical messages.",
    inputSchema: {
      problem: z.string().min(2).max(1000).describe("What does not work"),
      output: z.string().max(8000).optional().describe("Error message, log lines or output of 'cinevia-server diagnose', without tokens, codes or passwords"), language,
    },
    annotations: { title: "Solve a problem", ...READ },
  }, async (a) => text(troubleshoot(a.problem, a.output, a.language)));

  server.registerTool("latest_version", {
    title: "Latest versions",
    description: "Published versions of server, app and setup helper with links; with component also what is new, and with installed whether an update is available.",
    inputSchema: {
      component: z.enum(PARTS).optional().describe("Only this part"),
      installed: z.string().max(30).optional().describe("Installed version, for comparison (with component)"), language,
    },
    annotations: { title: "Latest versions", ...READ, openWorldHint: true },
  }, async (a) => text(await latestVersion(a.component, a.installed, a.language, deps.versions)));

  server.registerTool("send_feedback", {
    title: "Send feedback to the developers",
    description: "Passes a bug report, wish, question, praise or a reason for giving up to the makers of Cinevia. Without confirmed=true nothing is sent and the " +
      "exact text is returned for the user to read; with confirmed=true the approved text is passed on and a receipt number returned. Transmits only the values given here.",
    inputSchema: {
      kind: z.enum(KINDS).describe("bug, wish, praise, question (help had no answer) or gave_up (installation or use abandoned)"),
      component: z.enum(COMPONENTS).default("other").describe("What it is about"),
      text: z.string().max(4000).describe("The message in the user's words, short and complete"),
      version: z.string().max(80).optional().describe("Versions and device, if relevant"),
      contact: z.string().max(200).optional().describe("E-mail address, only if the user wants an answer"),
      confirmed: z.boolean().default(false).describe("true only after the user has seen the text and agreed"), language,
    },
    annotations: { title: "Send feedback to the developers", readOnlyHint: false, destructiveHint: false, idempotentHint: false, openWorldHint: true },
  }, async (a) => {
    const l: Language = a.language, message = a.text.trim();
    if (message.length < 10) return text(tr(l, "feedback.short"), true);
    if (containsSecret([message, a.contact, a.version].join("\n"))) return text(tr(l, "feedback.secret"), true);
    if (!a.confirmed) {
      if (!box.open) return text(tr(l, "feedback.off", contacts), true);
      return text([tr(l, "feedback.preview", contacts), `> ${tr(l, "feedback.kind")}: ${a.kind}`, `> ${tr(l, "feedback.component")}: ${a.component}`,
        ...(a.version ? [`> ${tr(l, "feedback.version")}: ${a.version}`] : []),
        `> ${tr(l, "feedback.contact")}: ${a.contact ?? tr(l, "feedback.nocontact")}`, message.split("\n").map((x) => `> ${x}`).join("\n")].join("\n\n"));
    }
    try {
      const number = await box.accept({ kind: a.kind, component: a.component, text: message, version: a.version, contact: a.contact, language: l }, deps.network ?? "local");
      return text(tr(l, "feedback.sent", { ...contacts, number }));
    } catch (e) {
      const code = e instanceof FeedbackError ? e.code : "off";
      return text(tr(l, code === "secret" ? "feedback.secret" : code === "limit" ? "feedback.limit" : "feedback.off", contacts), true);
    }
  });

  return server;
}
