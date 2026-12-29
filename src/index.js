// Contoh microservice IoT ringan (tanpa framework) — aman di bawah 32 MB
const http = require("node:http");
const PORT = process.env.PORT || 3000;
let last = null;

http.createServer((req, res) => {
  const send = (code, body) => { res.writeHead(code, { "Content-Type": "application/json" }); res.end(JSON.stringify(body)); };
  if (req.method === "GET" && (req.url === "/" || req.url === "/health")) return send(200, { status: "ok", service: "cylopod" });
  if (req.method === "GET" && req.url === "/sensor") return send(200, { last });
  if (req.method === "POST" && req.url === "/sensor") {
    let raw = "";
    req.on("data", (c) => { raw += c; if (raw.length > 8192) req.destroy(); });
    req.on("end", () => { try { last = { ...JSON.parse(raw), at: new Date().toISOString() }; send(201, { saved: true, data: last }); } catch { send(400, { error: "JSON tidak valid" }); } });
    return;
  }
  send(404, { error: "Route tidak ditemukan" });
}).listen(PORT, () => console.log("Service berjalan di port " + PORT));
