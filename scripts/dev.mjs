import { fileURLToPath } from "node:url";
import { createServer } from "node:http";
import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import { extname, join } from "node:path";
import { handleConsultation } from "../api/consultation.js";

const output = fileURLToPath(new URL("../dist/", import.meta.url));
const types = {
  ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8", ".webp": "image/webp",
  ".woff": "font/woff", ".pdf": "application/pdf",
};

async function serveConsultation(req, res) {
  const chunks = [];
  let length = 0;
  for await (const chunk of req) {
    length += chunk.length;
    if (length <= 24_000) chunks.push(chunk);
  }
  if (length > 24_000) {
    res.writeHead(413, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ message: "Please shorten your message." }));
    return;
  }
  const [status, body] = await handleConsultation({
    method: req.method, headers: req.headers, body: Buffer.concat(chunks).toString("utf-8"),
  });
  res.writeHead(status, { "Content-Type": "application/json", "Cache-Control": "no-store" });
  res.end(JSON.stringify(body));
}

const server = createServer(async (req, res) => {
  const path = new URL(req.url, "http://localhost").pathname;
  if (path === "/api/consultation" || path === "/api/consultation/") {
    await serveConsultation(req, res);
    return;
  }
  if (req.method !== "GET" && req.method !== "HEAD") {
    res.writeHead(405).end();
    return;
  }
  const file = join(output, path, extname(path) ? "" : "index.html");
  const exists = await stat(file).then(info => info.isFile(), () => false);
  const target = exists ? file : join(output, "404.html");
  res.writeHead(exists ? 200 : 404, { "Content-Type": types[extname(target)] || "application/octet-stream" });
  if (req.method === "HEAD") res.end();
  else createReadStream(target).pipe(res);
});

const port = Number(process.env.PORT) || 4173;
server.listen(port, "127.0.0.1", () => console.log(`FLOWIT is running at http://127.0.0.1:${port}`));

