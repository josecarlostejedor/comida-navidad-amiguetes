// Servidor para probar en tu ordenador:  npm run dev  ->  http://localhost:3000
import http from "http";
import { promises as fs } from "fs";
import path from "path";
import handler from "./api/respuestas.js";

const PUB = path.resolve("public");
const TIPOS = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".jpg": "image/jpeg", ".png": "image/png", ".svg": "image/svg+xml" };

http.createServer(async (req, res) => {
  const url = new URL(req.url, "http://localhost");
  if (url.pathname === "/api/respuestas") {
    let body = "";
    for await (const c of req) body += c;
    req.body = body ? JSON.parse(body) : {};
    req.query = Object.fromEntries(url.searchParams);
    res.status = c => { res.statusCode = c; return res; };
    res.json = o => { res.setHeader("Content-Type", "application/json"); res.end(JSON.stringify(o)); };
    return handler(req, res);
  }
  let f = path.join(PUB, decodeURIComponent(url.pathname));
  if (!f.startsWith(PUB)) { res.statusCode = 403; return res.end(); }
  if (url.pathname === "/") f = path.join(PUB, "index.html");
  try {
    const d = await fs.readFile(f);
    res.setHeader("Content-Type", TIPOS[path.extname(f)] || "application/octet-stream");
    res.end(d);
  } catch { res.statusCode = 404; res.end("No encontrado"); }
}).listen(process.env.PORT || 3000, () => console.log("Abierto en http://localhost:" + (process.env.PORT || 3000)));
