#!/usr/bin/env node
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { createServer } from "./server.js";
import { FeedbackBox } from "./feedback.js";
import { httpServer } from "./http.js";
import { VERSION } from "./constants.js";

const args = process.argv.slice(2);
const feedback = new FeedbackBox(process.env.CINEVIA_HELP_FEEDBACK || undefined);
if (args.includes("--version")) console.log(VERSION);
else if (args.includes("--http")) {
  const port = Number(process.env.PORT ?? 8080), host = process.env.HOST ?? "127.0.0.1";
  const s = httpServer({ feedback }, process.env.TRUST_PROXY === "1");
  s.requestTimeout = 15_000;
  s.listen(port, host, () => console.error(`cinevia-help ${VERSION} on http://${host}:${port}/mcp`));
  for (const sig of ["SIGTERM", "SIGINT"] as const) process.on(sig, () => s.close(() => process.exit(0)));
} else await createServer({ feedback }).connect(new StdioServerTransport());
