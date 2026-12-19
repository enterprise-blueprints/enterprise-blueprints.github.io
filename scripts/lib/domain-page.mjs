// A static page for each domain, such as dist/grants/index.html. The library itself is one page whose
// addresses use a "#", which never reaches the server, so a search engine sees only that one page. Each
// domain page gives a search engine, a link preview and a reader without JavaScript the domain's title,
// summary, overview, processes, people, outcomes and capabilities, and links into the full model.
// Every link stays relative, so the pages work under a GitHub Pages project path and from disk.

const esc = x => String(x).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;")
export const slugOf = m => m.id.split(".").at(-1)

// The library's icon, the same as the main page's.
const icon = `<link rel="icon" type="image/svg+xml" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='7' fill='%231f5fbf'/%3E%3Cpath d='M5 11 16 5.5 27 11 16 16.5Z M5 16.5 16 22 27 16.5 M5 22 16 27.5 27 22' fill='none' stroke='white' stroke-width='2' stroke-linejoin='round'/%3E%3C/svg%3E">`

const style = `:root{color-scheme:light dark;--bg:light-dark(#fff,#0f141b);--text:light-dark(#17202e,#e6eaf0);--muted:light-dark(#4f5b6d,#a3adbc);--accent:light-dark(#1f5fbf,#7fb0ff);--line:light-dark(#dfe4ea,#2a3340)}
body{margin:0;background:var(--bg);color:var(--text);font:1.0625rem/1.6 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}
header,main,footer{max-width:46rem;margin:0 auto;padding:0 1.25rem}
header{padding-top:1.25rem;padding-bottom:1.25rem;border-bottom:1px solid var(--line)}
header a{color:var(--text);font-weight:700;text-decoration:none}
h1{font-size:2.25rem;line-height:1.2;margin:.25rem 0 .75rem}
h2{font-size:1.375rem;margin:2.25rem 0 .5rem}
a{color:var(--accent)}
.kicker{margin:2rem 0 0;color:var(--muted);font-size:.875rem;font-weight:600;text-transform:uppercase;letter-spacing:.04em}
.lead{font-size:1.1875rem}
.open{display:inline-block;margin:.5rem 0;padding:.625rem 1rem;border-radius:.5rem;background:var(--accent);color:var(--bg);font-weight:600;text-decoration:none}
li{margin:.5rem 0}
li p{margin:.125rem 0 0;color:var(--muted)}
footer{margin-top:3rem;padding-top:1.25rem;padding-bottom:2rem;border-top:1px solid var(--line);color:var(--muted);font-size:.9375rem}`

// m: a domain model. file: its JSON file's name in data/. siteUrl: the library's published address, ending in "/".
export function domainPage(m, file, siteUrl) {
  const slug = slugOf(m), at = (key, id) => `../#${slug}/${key}/${id}`
  const item = (href, title, text) => `<li><a href="${esc(href)}">${esc(title)}</a>${text ? `<p>${esc(text)}</p>` : ""}</li>`
  const section = (heading, lead, items) => items.length ? `<h2>${heading}</h2>\n<p>${lead}</p>\n<ul>\n${items.join("\n")}\n</ul>\n` : ""
  const address = siteUrl + slug + "/"
  return `<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(m.title)} · Public Sector Blueprints</title>
<meta name="description" content="${esc(m.summary)}">
<link rel="canonical" href="${esc(address)}">
<meta property="og:title" content="${esc(m.title)}">
<meta property="og:description" content="${esc(m.summary)}">
<meta property="og:type" content="article">
<meta property="og:url" content="${esc(address)}">
<meta property="og:site_name" content="Public Sector Blueprints">
${icon}
<style>${style}</style>
<header><a href="../">Public Sector Blueprints</a></header>
<main>
<p class="kicker">${esc(m.topic)}</p>
<h1>${esc(m.title)}</h1>
<p class="lead">${esc(m.summary)}</p>
<p><a class="open" href="../#${slug}">Open the full model</a></p>
${m.overview.split(/\n\s*\n/).map(p => `<p>${esc(p)}</p>`).join("\n")}
${section("Processes", "The work, in its usual order. Each process opens with its steps and who does each one.", m.processes.map(p => item(at("processes", p.id), p.title, p.description)))}${section("People", "The people who take part in the work.", m.personas.map(p => item(at("personas", p.id), p.title, p.responsibility)))}${section("Outcomes", "What the agency exists to deliver, and how it measures progress.", (m.outcomes || []).map(o => item(at("outcomes", o.id), o.title, o.description)))}${section("Capabilities", "What the organization needs to be able to do.", (m.capabilities || []).map(c => item(at("capabilities", c.id), c.title, c.description)))}</main>
<footer>
<p>This reference model illustrates common practice. Each agency organizes its work differently, and the examples, personas, measures and system designs are illustrative.</p>
<p><a href="../#${slug}">Open the full model</a> · <a href="../data/${esc(file)}">Read it as JSON</a> · <a href="../">All domains</a></p>
</footer>
</html>
`
}

// The sitemap lists the library and each domain page, so a search engine finds the pages without a link to follow.
export const sitemap = (models, siteUrl) => `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${[siteUrl, ...models.map(m => siteUrl + slugOf(m) + "/")].map(u => `<url><loc>${esc(u)}</loc></url>`).join("\n")}
</urlset>
`

// For a reader without JavaScript, the library page lists the domain pages.
export const noscriptList = models => `<noscript><p>The library needs JavaScript. Without it, you can read a summary of each domain:</p><ul>${[...models].sort((a, b) => a.title.localeCompare(b.title)).map(m => `<li><a href="${slugOf(m)}/">${esc(m.title)}</a></li>`).join("")}</ul></noscript>`
