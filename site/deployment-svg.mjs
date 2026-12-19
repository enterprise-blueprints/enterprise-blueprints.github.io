// The physical architecture of an implementation: a band for each zone, from the public at the top to partners at the
// bottom, with the implementation's nodes side by side in each, five to a row, and the components each one runs. A
// numbered line joins two nodes for each connection: solid when integrations cross it, dashed when a node only reads
// the data it shows. Lines run in the gaps between rows and between nodes, so none passes behind a box.
export const zoneNames = { public: 'Public', cloud: 'Hosting', provider: 'Providers', agency: 'Agency', partner: 'Partners' }
export function deploymentSVG(m, x, interactive = false) {
 const t = m.referenceModels.technical, root = '#' + m.id.split('.').at(-1) + '/'
 const ink = '#163548', slate = '#456275', line = '#cfdddf', white = '#fff'
 const tints = { public: ['#00675e', '#e1f4ee'], cloud: ['#265590', '#e8f0fd'], provider: ['#654688', '#f1ecf9'], agency: ['#885511', '#fbf1da'], partner: ['#8c4355', '#faeaee'] }
 const xml = s => String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')
 const txt = (x, y, s, size = 14, weight = 500, c = ink, a = 'start') => `<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}" fill="${c}" text-anchor="${a}" dominant-baseline="central">${xml(s)}</text>`
 const units = s => [...s].reduce((n, ch) => n + (/[ilIjt fr.,’']/.test(ch) ? .34 : /[MWmw]/.test(ch) ? .92 : /[A-Z]/.test(ch) ? .74 : .58), 0)
 const lines = (s, width, size) => {
  const out = []
  for (const word of s.split(' ')) {
   if (out.length && units(out.at(-1) + ' ' + word) * size <= width) out[out.length - 1] += ' ' + word
   else out.push(word)
  }
  return out
 }
 const zones = Object.keys(zoneNames).filter(z => x.zones.some(y => y.id === z))
 const node = id => x.nodes.find(n => n.id === id), title = id => node(id).title
 const runs = id => x.bindings.filter(b => b.node === id).map(b => t.components.find(c => c.id === b.component))
 const weight = c => c.integrations.length ? 3 : 1
 const choose = (n, k) => k === 0 ? [[]] : n < k ? [] : [...choose(n - 1, k - 1).map(c => [...c, n - 1]), ...choose(n - 1, k)]
 // A zone with more nodes than fit across the page wraps onto a second row inside its band. The nodes that connect to
 // the zones above go in the first row and those that connect to the zones below in the second, where they can.
 const perRow = 5
 const rowsOf = z => {
  const ids = x.nodes.filter(n => n.zone === z).map(n => n.id), at = zones.indexOf(z)
  if (ids.length <= perRow) return [ids]
  if (ids.length > 2 * perRow) return ids.reduce((out, id, i) => (i % perRow ? out.at(-1).push(id) : out.push([id]), out), [])
  const pull = id => x.connections.filter(c => c.between.includes(id)).map(c => [zones.indexOf(node(c.between.find(o => o !== id)).zone), weight(c)])
  let best = null
  for (const pick of choose(ids.length, Math.ceil(ids.length / 2))) {
   const top = pick.map(i => ids[i])
   const cost = ids.reduce((n, id) => n + pull(id).reduce((m, [z, w]) => m + (z < at && !top.includes(id) || z > at && top.includes(id) ? w : 0), 0), 0)
   if (!best || cost < best.cost) best = { cost, rows: [top, ids.filter(id => !top.includes(id))] }
  }
  return best.rows
 }
 const rows = zones.flatMap(z => rowsOf(z).map(ids => ({ zone: z, ids })))
 const rowOf = Object.fromEntries(rows.flatMap((r, i) => r.ids.map(id => [id, i])))
 const band = id => rowOf[id], members = rows.map(r => r.ids)
 // Placement. The bands share a row of slots as wide as the largest zone. Within a band, the nodes that connect to
 // each other sit next to each other where they can, those that exchange integrations first, and a node sits above or
 // below the nodes it connects to in other bands where it can.
 const permutations = a => a.length < 2 ? [a] : a.flatMap((v, i) => permutations([...a.slice(0, i), ...a.slice(i + 1)]).map(p => [v, ...p]))
 const apart = (p, ids) => x.connections.filter(c => c.between.every(id => ids.includes(id)) && Math.abs(p.indexOf(c.between[0]) - p.indexOf(c.between[1])) > 1).reduce((n, c) => n + weight(c), 0)
 const slots = Math.max(...members.map(a => a.length)), widest = members.findIndex(a => a.length === slots)
 let best = null
 for (const p of slots > 6 ? [members[widest]] : permutations(members[widest])) {
  const slot = Object.fromEntries(p.map((id, i) => [id, i])), rest = members.map((_, i) => i).filter(i => i !== widest)
  let cost = apart(p, p) * 100
  while (rest.length) {
   const pull = i => x.connections.filter(c => c.between.some(id => members[i].includes(id)) && c.between.some(id => id in slot)).reduce((n, c) => n + weight(c), 0)
   rest.sort((i, j) => pull(j) - pull(i))
   const ids = members[rest.shift()]
   let pick = null
   for (const q of ids.length > 5 ? [ids] : permutations(ids)) for (const s of choose(slots, ids.length)) {
    let c = apart(q, ids) * 100
    // A line that crosses a band runs straighter when that band leaves its slot empty.
    const blocked = (id, other, at) => Object.keys(slot).some(n => slot[n] === at && band(n) > Math.min(band(id), band(other)) && band(n) < Math.max(band(id), band(other)))
    for (const conn of x.connections) {
     const [a, b] = conn.between
     if (q.includes(a) && b in slot) c += (Math.abs(s[q.indexOf(a)] - slot[b]) + 2 * blocked(a, b, s[q.indexOf(a)])) * weight(conn)
     if (q.includes(b) && a in slot) c += (Math.abs(s[q.indexOf(b)] - slot[a]) + 2 * blocked(b, a, s[q.indexOf(b)])) * weight(conn)
    }
    if (!pick || c < pick.c) pick = { c, q, s }
   }
   pick.q.forEach((id, k) => slot[id] = pick.s[k])
   cost += pick.c
  }
  if (!best || cost < best.cost) best = { cost, slot }
 }
 const slot = best.slot, order = members.map(ids => [...ids].sort((a, b) => slot[a] - slot[b]))
 // Sizes across the page: a label column for each band, then the slots.
 const W = 184, gx = 40, pad = 22, labelW = 140, bandPad = 16, lane = 24
 const left = id => pad + labelW + slot[id] * (W + gx), mid = id => left(id) + W / 2
 const size = {}
 for (const id of x.nodes.map(n => n.id)) {
  const names = lines(title(id), W - 30, 15), comps = runs(id).map(c => lines(c.title, W - 32, 13))
  size[id] = { names, comps, h: 18 + names.length * 19 + 10 + comps.reduce((s, l) => s + l.length * 17 + 5, 0) + 10 }
 }
 // Each connection takes one of four routes: along a band between neighbours (stack), below a band between two nodes in
 // it (bracket), down to the next band (step), or down through the bands between (channel).
 const routes = x.connections.map((c, i) => {
  let [a, b] = c.between
  if (band(a) > band(b) || (band(a) === band(b) && slot[a] > slot[b])) [a, b] = [b, a]
  const span = band(b) - band(a), next = span === 0 && order[band(a)].indexOf(b) - order[band(a)].indexOf(a) === 1
  return { n: i + 1, c, a, b, kind: span === 0 ? (next ? 'stack' : 'bracket') : span === 1 ? 'step' : 'channel' }
 })
 // Where each line meets a node: spread along its bottom or top, in the order of the nodes at the other end.
 const ends = {}
 for (const r of routes) if (r.kind !== 'stack') {
  (ends[r.a + 'b'] ||= []).push({ r, other: r.b });
  (ends[r.b + (r.kind === 'bracket' ? 'b' : 't')] ||= []).push({ r, other: r.a })
 }
 const port = (id, side, r) => {
  const list = ends[id + side].sort((p, q) => (mid(p.other) - mid(q.other)) || (p.r.n - q.r.n))
  return left(id) + (list.findIndex(e => e.r === r) + 1) * W / (list.length + 1)
 }
 for (const r of routes) if (r.kind !== 'stack') { r.xa = port(r.a, 'b', r); r.xb = port(r.b, r.kind === 'bracket' ? 'b' : 't', r) }
 // A channel runs down a gap no box, neighbour line or other channel uses, nearest its two ends, or else down the right.
 const right = pad + labelW + slots * (W + gx) - gx + 16, used = []
 let outside = 0
 for (const r of routes.filter(r => r.kind === 'channel')) {
  const crossed = rows.map((_, i) => i).filter(i => i > band(r.a) && i < band(r.b))
  const ports = routes.filter(s => s !== r && s.kind !== 'stack').flatMap(s => [band(s.a) === band(r.a) && s.xa, band(s.b) === band(r.b) && s.kind !== 'bracket' && s.xb]).filter(Boolean)
  const clear = X => !crossed.some(i => order[i].some(id => X > left(id) - 12 && X < left(id) + W + 12)
    || routes.some(s => s.kind === 'stack' && band(s.a) === i && X > left(s.a) + W - 12 && X < left(s.b) + 12))
   && !used.some(u => Math.abs(u - X) < 16) && !ports.some(px => Math.abs(px - X) < 12)
  const gaps = [...Array(slots).keys()].flatMap(s => [pad + labelW + s * (W + gx) + W / 2, s < slots - 1 && pad + labelW + s * (W + gx) + W + gx / 2]).filter(Boolean)
  r.X = [r.xa, r.xb, ...gaps].sort((p, q) => Math.abs(p - r.xa) + Math.abs(p - r.xb) - Math.abs(q - r.xa) - Math.abs(q - r.xb)).find(clear)
  if (r.X === undefined) r.X = right + 8 + lane / 2 + outside++ * lane
  used.push(r.X)
 }
 // The horizontal runs in the gap below each band, each on a lane that no run it overlaps uses. A run that comes down
 // where another turns down to the band below sits above it, so the two never share a stretch of line.
 const runsIn = rows.map(() => [])
 const run = (r, g, a, b, key, down) => { if (Math.abs(a - b) > 1) runsIn[g].push({ r, key, lo: Math.min(a, b), hi: Math.max(a, b), up: [a], down: down ? [b] : [], bracket: r.kind === 'bracket' }) }
 for (const r of routes) {
  if (r.kind === 'step') run(r, band(r.a), r.xa, r.xb, 'y1', true)
  if (r.kind === 'bracket') { run(r, band(r.a), r.xa, r.xb, 'y1', false); runsIn[band(r.a)].at(-1)?.r === r && runsIn[band(r.a)].at(-1).up.push(r.xb) }
  if (r.kind === 'channel') { run(r, band(r.a), r.xa, r.X, 'y1', true); run(r, band(r.b) - 1, r.X, r.xb, 'y2', true) }
 }
 const lanes = runsIn.map(list => {
  const taken = [], placed = [], near = (p, q) => p.some(a => q.some(b => Math.abs(a - b) < 8))
  const waiting = [...list].sort((p, q) => (q.bracket - p.bracket) || (p.hi - p.lo) - (q.hi - q.lo))
  while (waiting.length) {
   const i = Math.max(0, waiting.findIndex(s => !waiting.some(o => o !== s && near(o.up, s.down))))
   const s = waiting.splice(i, 1)[0]
   let k = Math.max(0, ...placed.filter(o => near(o.up, s.down)).map(o => o.lane + 1))
   while ((taken[k] ||= []).some(o => s.lo < o.hi + 14 && o.lo < s.hi + 14)) k++
   taken[k].push(s); s.lane = k; placed.push(s)
  }
  return taken.length
 })
 // Heights down the page: the header, then each row and the gap below it. A zone's band holds its rows and the gaps
 // between them, and its label sits in its first row.
 const width = right + (outside ? 8 + outside * lane : 0) + pad
 const hosting = interactive ? [] : lines(x.hosting, width - 2 * pad, 13), head = interactive ? 0 : 74 + hosting.length * 17 + 8
 const labels = zones.map(z => lines(x.zones.find(y => y.id === z).title, labelW - 26, 14))
 const first = i => i === 0 || rows[i - 1].zone !== rows[i].zone, last = i => i === rows.length - 1 || rows[i + 1].zone !== rows[i].zone
 const bandH = rows.map((r, i) => Math.max(first(i) ? 52 + labels[zones.indexOf(r.zone)].length * 17 + 6 : 0, ...order[i].map(id => size[id].h + 2 * bandPad)))
 const gapH = lanes.map((n, i) => i < rows.length - 1 ? Math.max(last(i) ? 40 : 24, 16 + n * lane) : n ? 16 + n * lane : 0)
 const bandTop = [], gapTop = []
 let y = pad + head
 rows.forEach((_, i) => { bandTop[i] = y; y += bandH[i]; gapTop[i] = y; y += gapH[i] })
 const bottom = y
 const box = {}
 for (const id of x.nodes.map(n => n.id)) box[id] = { x: left(id), y: bandTop[band(id)] + bandPad, w: W, h: size[id].h, ...size[id] }
 for (const [g, list] of runsIn.entries()) for (const s of list) s.r[s.key] = gapTop[g] + (gapH[g] - lanes[g] * lane) / 2 + (s.lane + .5) * lane
 const zoneArt = [], art = [], links = [], badges = [], placedBadges = []
 zones.forEach((z, i) => {
  const [c, tint] = tints[z], a = rows.findIndex(r => r.zone === z), b = rows.findLastIndex(r => r.zone === z)
  zoneArt.push(`<rect x="${pad}" y="${bandTop[a]}" width="${width - 2 * pad}" height="${bandTop[b] + bandH[b] - bandTop[a]}" rx="12" fill="${tint}"/>`,
   txt(pad + 14, bandTop[a] + 22, zoneNames[z].toUpperCase(), 12, 700, c),
   ...labels[i].map((l, j) => txt(pad + 14, bandTop[a] + 44 + j * 17, l, 14, 600, ink)))
 })
 // Each line's points first, so the numbers can be placed with every line known.
 const drawn = routes.map(r => {
  const A = box[r.a], B = box[r.b]
  let pts
  if (r.kind === 'stack') { const yy = A.y + Math.min(A.h, B.h) / 2; pts = [[A.x + A.w, yy], [B.x, yy]] }
  else if (r.kind === 'bracket') pts = [[r.xa, A.y + A.h], [r.xa, r.y1], [r.xb, r.y1], [r.xb, B.y + B.h]]
  else if (r.kind === 'step') pts = r.y1 === undefined ? [[r.xa, A.y + A.h], [r.xb, B.y]] : [[r.xa, A.y + A.h], [r.xa, r.y1], [r.xb, r.y1], [r.xb, B.y]]
  else pts = [[r.xa, A.y + A.h], ...(r.y1 === undefined ? [] : [[r.xa, r.y1], [r.X, r.y1]]), ...(r.y2 === undefined ? [] : [[r.X, r.y2], [r.xb, r.y2]]), [r.xb, B.y]]
  const segs = pts.slice(1).map((p, k) => [pts[k], p]).map(([p, q]) => ({ p, q, len: Math.abs(q[0] - p[0]) + Math.abs(q[1] - p[1]) })).sort((u, v) => v.len - u.len)
  return { r, pts, segs }
 })
 // The number sits halfway along the longest stretch of its line, or slides along it, or moves to another stretch,
 // to clear the numbers already placed. Lines with the least room to slide are numbered first.
 const spot = new Map()
 for (const { r, segs } of [...drawn].sort((u, v) => u.segs[0].len - v.segs[0].len)) {
  const tries = segs.flatMap(({ p, q, len }) => [0, 1, -1, 2, -2, 3, -3, 4, -4].map(k => .5 + k * 26 / Math.max(len, 1)).filter(f => f > .1 && f < .9).map(f => [p[0] + (q[0] - p[0]) * f, p[1] + (q[1] - p[1]) * f]))
  const at = tries.find(([px, py]) => !placedBadges.some(([qx, qy]) => Math.hypot(px - qx, py - qy) < 30)) ?? tries[0]
  placedBadges.push(at)
  spot.set(r, at)
 }
 for (const { r, pts } of drawn) {
  const [bx, by] = spot.get(r)
  const solid = r.c.integrations.length
  const name = `${r.n} · ${title(r.a)} and ${title(r.b)} · ${r.c.method}`
  const body = `<path d="M${pts.map(p => p.join(' ')).join('L')}" stroke="${slate}" stroke-width="${solid ? 2 : 1.5}" fill="none" stroke-linejoin="round"${solid ? '' : ' stroke-dasharray="5 4"'}/>`
  links.push(interactive ? `<g><title>${xml(name)}</title>${body}</g>` : body)
  badges.push(`<g>${interactive ? `<title>${xml(name)}</title>` : ''}<circle cx="${bx}" cy="${by}" r="10" fill="${ink}"/>${txt(bx, by, r.n, 11, 700, white, 'middle')}</g>`)
 }
 for (const id of order.flat()) {
  const b = box[id], [c] = tints[node(id).zone]
  let yy = b.y + 18
  const parts = [`<rect x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" rx="9" fill="${white}" stroke="${line}"/>`, `<rect x="${b.x}" y="${b.y + 10}" width="4" height="${b.h - 20}" rx="2" fill="${c}"/>`]
  for (const l of b.names) { parts.push(txt(b.x + 16, yy, l, 15, 700)); yy += 19 }
  yy += 10
  runs(id).forEach((comp, j) => {
   const label = b.comps[j].map((l, k) => txt(b.x + 16, yy + k * 17, l, 13, 500, slate)).join('')
   parts.push(interactive ? `<a href="${xml(root + 'implementations/' + x.id + '/' + comp.id)}" aria-label="${xml(comp.title)}"><title>${xml(comp.title)}</title>${label}</a>` : label)
   yy += b.comps[j].length * 17 + 5
  })
  art.push(parts.join(''))
 }
 // The downloadable file stands on its own, so it names the implementation and lists the connections below the diagram.
 let height = bottom + (gapH.at(-1) ? 0 : 6) + pad
 const foot = []
 if (!interactive) {
  for (const r of routes) {
   const text = lines(`${r.n}. ${title(r.a)} and ${title(r.b)}: ${r.c.method}.`, width - 2 * pad, 14)
   text.forEach((l, k) => foot.push(txt(pad, height + 8 + k * 18, l, 14, 500, ink)))
   height += text.length * 18 + 6
  }
  height += pad
 }
 const header = interactive ? '' : txt(pad, pad + 14, 'Deployment · ' + x.vendor, 24, 700) + txt(pad, pad + 46, x.title, 16, 500, slate) + hosting.map((l, k) => txt(pad, pad + 74 + k * 17, l, 13, 500, slate)).join('')
 return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" style="width:${width}px;min-width:${width}px" role="${interactive ? 'group' : 'img'}" aria-label="${xml('Deployment of ' + x.title)}" font-family="Segoe UI, Arial, sans-serif"><title>${xml(m.title + ' · Deployment of ' + x.title)}</title>${interactive ? '' : `<rect width="${width}" height="${height}" fill="${white}"/>`}${header}${zoneArt.join('')}${links.join('')}${art.join('')}${badges.join('')}${foot.join('')}</svg>\n`
}
