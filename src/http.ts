import { createServer as createHttp, type IncomingMessage, type Server, type ServerResponse } from "node:http";
import { StreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/streamableHttp.js";
import { type Dependencies, createServer } from "./server.js";
import { VERSION } from "./constants.js";
import { knowledge } from "./knowledge.js";

const WEBSITE = String(knowledge.facts.website);
const BODY_LIMIT = 64 * 1024;

/** The /24 or /48 of the asker, only for the limits and only in memory. X-Real-IP is set by the proxy in front. */
export function network(req: IncomingMessage, trustProxy: boolean): string {
  const h = req.headers["x-real-ip"];
  const a = ((trustProxy && typeof h === "string" ? h : req.socket.remoteAddress) ?? "").replace(/^::ffff:/, "");
  if (a.includes(":")) return a.split(":").slice(0, 3).join(":");
  return a.split(".").slice(0, 3).join(".");
}

export class RateLimit {
  private buckets = new Map<string, { tokens: number; at: number }>();
  /** Assistants in the cloud ask for many users from few addresses, hence generous. */
  constructor(private burst = 1200, private perMinute = 1200) {}
  /** Forgets everybody whose bucket is full again; called every minute. */
  forget(now = Date.now()): void {
    for (const [k, b] of this.buckets) if (b.tokens + ((now - b.at) / 60_000) * this.perMinute >= this.burst) this.buckets.delete(k);
  }
  get size(): number { return this.buckets.size; }
  allow(key: string, now = Date.now()): boolean {
    const b = this.buckets.get(key) ?? { tokens: this.burst, at: now };
    b.tokens = Math.min(this.burst, b.tokens + ((now - b.at) / 60_000) * this.perMinute);
    b.at = now;
    this.buckets.set(key, b);
    if (b.tokens < 1) return false;
    b.tokens -= 1;
    return true;
  }
}

function send(res: ServerResponse, status: number, body: unknown, headers: Record<string, string> = {}) {
  res.writeHead(status, { "Content-Type": "application/json", "Cache-Control": "no-store", ...headers });
  res.end(JSON.stringify(body));
}

async function read(req: IncomingMessage): Promise<unknown> {
  const parts: Buffer[] = [];
  let size = 0;
  for await (const c of req) {
    size += (c as Buffer).length;
    if (size > BODY_LIMIT) throw new RangeError("too large");
    parts.push(c as Buffer);
  }
  return JSON.parse(Buffer.concat(parts).toString("utf8"));
}

/** Streamable HTTP without sessions: every request stands alone, nothing about a conversation is kept. */
export function httpServer(deps: Dependencies = {}, trustProxy = false, limit = new RateLimit()): Server {
  const challenge = process.env.OPENAI_APPS_CHALLENGE;
  const cleaner = setInterval(() => { limit.forget(); deps.feedback?.forget(); }, 60_000);
  const yearly = setInterval(() => void deps.feedback?.tidy(), 6 * 3_600_000);
  yearly.unref();
  void deps.feedback?.tidy();
  cleaner.unref();
  return createHttp(async (req, res) => {
    const path = (req.url ?? "").split("?")[0];
    res.setHeader("Access-Control-Allow-Origin", "*");
    if (path === "/health") return send(res, 200, { status: "ok", version: VERSION });
    if (path === "/.well-known/openai-apps-challenge" && challenge) {
      res.writeHead(200, { "Content-Type": "text/plain" });
      return void res.end(challenge);
    }
    if (path === "/") {
      res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
      return void res.end(`Cinevia help, MCP server (Streamable HTTP): add this address with /mcp to your assistant.\nWebsite: ${WEBSITE}\n`);
    }
    if (path !== "/mcp") return send(res, 404, { error: "not found; the MCP endpoint is /mcp" });
    if (req.method === "OPTIONS") {
      res.writeHead(204, { "Access-Control-Allow-Methods": "POST", "Access-Control-Allow-Headers": "content-type, accept, mcp-protocol-version, mcp-session-id" });
      return void res.end();
    }
    if (req.method !== "POST") return send(res, 405, { jsonrpc: "2.0", error: { code: -32000, message: "Only POST" }, id: null }, { Allow: "POST" });
    const from = network(req, trustProxy);
    if (!limit.allow(from)) return send(res, 429, { jsonrpc: "2.0", error: { code: -32000, message: "Too many requests, please wait a minute" }, id: null }, { "Retry-After": "60" });
    let body: unknown;
    try { body = await read(req); } catch (e) {
      return send(res, e instanceof RangeError ? 413 : 400, { jsonrpc: "2.0", error: { code: -32700, message: e instanceof RangeError ? "Request too large" : "Not JSON" }, id: null });
    }
    const server = createServer({ ...deps, network: from });
    const transport = new StreamableHTTPServerTransport({ sessionIdGenerator: undefined, enableJsonResponse: true });
    res.on("close", () => { void transport.close(); void server.close(); });
    try {
      await server.connect(transport);
      await transport.handleRequest(req, res, body);
    } catch {
      if (!res.headersSent) send(res, 500, { jsonrpc: "2.0", error: { code: -32603, message: "Internal error" }, id: null });
    }
  });
}
