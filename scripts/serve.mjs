// Serve dist/ on http://localhost:4330 for local previews. No dependencies.
// The site uses only relative links, so it works the same here, from a file
// and under a GitHub Pages project path.
import { createServer } from "node:http"
import { readFile } from "node:fs/promises"
import { extname, join, normalize, resolve } from "node:path"
import { fileURLToPath } from "node:url"

const root = resolve(fileURLToPath(new URL("../dist/", import.meta.url)))
const port = Number(process.env.PORT) || 4330
const types = {
  ".html": "text/html; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".webp": "image/webp",
  ".jpg": "image/jpeg",
  ".png": "image/png",
  ".ico": "image/x-icon",
}

createServer(async (req, res) => {
  const path = decodeURIComponent(new URL(req.url, "http://localhost").pathname)
  let target = normalize(join(root, path.endsWith("/") ? path + "index.html" : path))
  if (!target.startsWith(root)) {
    res.writeHead(403).end()
    return
  }
  try {
    const body = await readFile(target)
    res.writeHead(200, { "content-type": types[extname(target)] || "application/octet-stream", "cache-control": "no-store" })
    res.end(body)
  } catch {
    target = join(root, "404.html")
    res.writeHead(404, { "content-type": types[".html"] })
    res.end(await readFile(target).catch(() => "Not found"))
  }
}).listen(port, () => console.log(`Serving dist/ at http://localhost:${port}/`))
