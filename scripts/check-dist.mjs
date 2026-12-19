// Check the built site in dist/ before it's published: every file the page,
// the domain pages and the catalog link to exists, and no link starts with "/",
// which would break under a GitHub Pages project path such as
// /public-sector-blueprints/.
import assert from "node:assert/strict"
import { existsSync, readFileSync } from "node:fs"
import { resolve } from "node:path"
import { fileURLToPath, pathToFileURL } from "node:url"

// The folder to check: the first argument, or dist/ beside this script's folder.
const folder = process.argv[2] ? resolve(process.argv[2]) : fileURLToPath(new URL("../dist/", import.meta.url))
const dist = pathToFileURL(folder.replace(/[\\/]?$/, "/"))
const read = name => readFileSync(new URL(name, dist), "utf8")
const exists = name => existsSync(new URL(name, dist))

for (const name of ["index.html", "404.html", ".nojekyll", "sitemap.xml", "robots.txt", "data/catalog.json", "data/reference.schema.json", "data/shared.json", "data/shared.schema.json"]) assert(exists(name), "Missing " + name)

// The local files a page links to, relative to dist/. A link to a folder, such as "grants/" or "../", means its index.html.
const linksIn = (name, html) => {
  const local = new Set(), base = new URL(name, dist)
  for (const [, url] of html.matchAll(/(?:href|src|srcset)="([^"#][^"]*)"/g)) {
    if (/^(https?:|mailto:|data:|\$\{)/.test(url)) continue
    assert(!url.startsWith("/"), "Root-relative link in " + name + " breaks under a project path: " + url)
    const path = new URL(url.split(/[?#\s]/)[0], base).href.slice(dist.href.length)
    assert(!path.startsWith(".."), "A link in " + name + " leaves the site: " + url)
    local.add(path === "" || path.endsWith("/") ? path + "index.html" : path)
  }
  return local
}
const html = read("index.html")
// Links and sources written into the page, plus the 'data/…' paths its scripts build.
const local = linksIn("index.html", html)
for (const [, url] of html.matchAll(/'((?:data|assets)\/[^'$]+\.(?:json|svg|webp|jpg|png))'/g)) local.add(url)
for (const url of local) assert(exists(url), "Broken link in index.html: " + url)

const catalog = JSON.parse(read("data/catalog.json"))
let files = 0
for (const d of catalog.domains) {
  assert(exists("data/" + d.href), "Missing domain file " + d.href)
  files++
  for (const path of Object.values(d.diagrams || {})) {
    assert(exists("data/" + path), "Missing diagram " + path)
    files++
  }
}
// Each domain has a static page for search engines, with its own title, description and canonical address,
// which the sitemap lists and the library page links to for a reader without JavaScript.
const sitemap = read("sitemap.xml")
const home = sitemap.match(/<loc>([^<]+)<\/loc>/)[1]
assert(read("robots.txt").includes("Sitemap: " + home + "sitemap.xml"), "robots.txt doesn't name the sitemap")
assert(read("404.html").includes('href="' + new URL(home).pathname + '"'), "404.html doesn't link to the library's path")
let pageLinks = 0
for (const d of catalog.domains) {
  const name = d.id.split(".").at(-1) + "/index.html"
  assert(exists(name), "Missing domain page " + name)
  assert(local.has(name), "index.html doesn't link to " + name)
  const page = read(name)
  for (const tag of ["<title>", '<meta name="description"', '<link rel="canonical"', '<meta property="og:title"']) assert(page.includes(tag), name + " has no " + tag)
  const canonical = page.match(/<link rel="canonical" href="([^"]+)"/)[1]
  assert(sitemap.includes("<loc>" + canonical + "</loc>"), "sitemap.xml doesn't list " + canonical)
  for (const url of linksIn(name, page)) { assert(exists(url), "Broken link in " + name + ": " + url); pageLinks++ }
}
console.log(`Checked ${local.size} page links, ${catalog.domains.length} domain pages with ${pageLinks} links and ${files} catalog files in dist/.`)
