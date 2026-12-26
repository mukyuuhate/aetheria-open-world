// Aetheria static server (Node.js 22+, no dependencies; runs with type stripping)
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const port = Number(process.env.PORT ?? 3000);

createServer(async (req, res) => {
  try {
    const html = await readFile(join(here, "index.html"));
    res.writeHead(200, { "content-type": "text/html; charset=utf-8" });
    res.end(html);
  } catch {
    res.writeHead(500, { "content-type": "text/plain" });
    res.end("index.html not found");
  }
}).listen(port, () => console.log(`Aetheria running at http://localhost:${port}`));
