// A tiny stand-in for Google's Form endpoint, for local tests only.
// POST /forms/d/e/<id>/formResponse  -> 200 for the known id, 404 for any other (like Google).
// GET  /__received                   -> everything received, for assertions.
// POST /__reset                      -> clear.
import http from "node:http";

const KNOWN_ID = process.env.MOCK_FORM_ID || "TESTFORM";
const PORT = Number(process.env.MOCK_PORT || 4010);
let received = [];

const server = http.createServer((req, res) => {
  const url = new URL(req.url, "http://localhost");
  if (req.method === "GET" && url.pathname === "/__received") {
    res.writeHead(200, { "content-type": "application/json" });
    return res.end(JSON.stringify(received));
  }
  if (req.method === "POST" && url.pathname === "/__reset") {
    received = [];
    res.writeHead(200);
    return res.end("ok");
  }
  const m = url.pathname.match(/^\/forms\/d\/e\/([^/]+)\/formResponse$/);
  if (req.method === "POST" && m) {
    let body = "";
    req.on("data", (c) => (body += c));
    req.on("end", () => {
      if (m[1] !== KNOWN_ID) {
        res.writeHead(404, { "content-type": "text/html" });
        return res.end("<h1>404</h1>");
      }
      const params = new URLSearchParams(body);
      const entries = {};
      for (const key of new Set(params.keys())) entries[key] = params.getAll(key);
      received.push({ contentType: req.headers["content-type"], entries });
      res.writeHead(200, { "content-type": "text/html" });
      res.end("<html><body>Your response has been recorded.</body></html>");
    });
    return;
  }
  res.writeHead(404);
  res.end();
});

server.listen(PORT, "127.0.0.1", () => console.log(`mock google on ${PORT}`));
