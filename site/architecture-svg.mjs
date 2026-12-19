// Both the inline explorer and the portable SVG diagrams use these visual keys.
export const layerStyles = {
 experience: ['#09695e','#e2f3ee','M3 4h18v13H3z M8 21h8 M12 17v4 M3 8h18'],
 services: ['#305e9b','#e7effc','M9 3h6v5H9z M3 16h6v5H3z M15 16h6v5h-6z M12 8v4 M6 16v-4h12v4'],
 records: ['#73529b','#f0ebf9','M4 6a8 3 0 1 0 16 0a8 3 0 1 0-16 0 M4 6v12a8 3 0 0 0 16 0V6 M4 12a8 3 0 0 0 16 0'],
 exchange: ['#8a561c','#fbefdb','M3 7h17l-4-4 M21 17H4l4 4 M20 7l-4 4 M4 17l4-4'],
 systems: ['#3d4f6b','#e9edf3','M4 21V8l8-5 8 5v13 M9 21v-6h6v6 M8 11h2 M14 11h2'],
 agents: ['#8c4355','#faeaee','M11 3l1.9 5.1L18 10l-5.1 1.9L11 17l-1.9-5.1L4 10l5.1-1.9z M18 14l.9 2.1L21 17l-2.1.9L18 20l-.9-2.1L15 17l2.1-.9z']
}
// A system component names the kind of system it is in place of a capability, since the solution relies on it but doesn't build it.
export const systemKinds = { system: 'Agency system', service: 'Government-wide service', partner: 'Partner system' }
// An AI agent's tile names the person who checks its work, since nothing it suggests counts until they act on it.
export const kindNote = (m, c) => c.kind === 'agent' ? 'Checked by the ' + m.personas.find(p => p.id === c.checkedBy).title.replace(/^[A-Z](?=[a-z])/, x => x.toLowerCase()) : systemKinds[c.kind]
// The logical architecture: a band for each layer with its components. Given the components a process relies on,
// it fills those tiles and leaves out the layers that hold none of them. Given an implementation, each tile names
// the product that builds the component instead of a capability it supports.
export function architectureSVG(m,active=null,implementation=null){
 const t=m.referenceModels.technical
 const layers=t.layers.filter(l=>!active||t.components.some(c=>c.layer===l.id&&active.includes(c.id)))
 const xml=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
 const rect=(x,y,w,h,r,fill,stroke='none')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}"/>`
 const label=(x,y,size,word,color='#173448',weight=400)=>`<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}" fill="${color}">${xml(word)}</text>`
 // A layer puts at most three components in a row, like the page, and grows a row for each three more.
 const per=layer=>t.components.filter(c=>c.layer===layer.id).length,rows=layer=>Math.ceil(per(layer)/3)
 const bands=layers.map(l=>158+(rows(l)-1)*120),tops=bands.map((_,i)=>182+bands.slice(0,i).reduce((a,b)=>a+b,0))
 const w=1440,foot=168+bands.reduce((a,b)=>a+b,0),h=foot+60
 const subtitle=implementation?implementation.title:'Logical architecture'
 const art=[rect(0,0,w,h,0,'#fafbf9'),rect(0,0,w,154,0,'#102f42'),
  label(52,46,18,'PUBLIC SECTOR BLUEPRINTS     /     '+subtitle.toUpperCase(),'#93e4cb',700),
  label(52,108,42,m.title,'white',700),
  label(1162,47,18,m.release,'#dbece9')]
 layers.forEach((layer,i)=>{
  const [ink,tint,path]=layerStyles[layer.id.split('.')[1]]
  const y=tops[i],band=bands[i],items=t.components.filter(c=>c.layer===layer.id),size=1064/Math.min(3,items.length)
  art.push(rect(44,y,1352,band-14,14,tint),
   `<path transform="translate(70,${y+22}) scale(1.3)" d="${path}" stroke="${ink}" fill="none" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>`,
   label(70,y+85,24,layer.title,ink,700),label(70,y+113,17,layer.description,ink))
  items.forEach((c,j)=>{
   const x=328+(j%3)*size,top=y+Math.floor(j/3)*120
   const description=implementation?implementation.bindings.find(b=>b.component===c.id).product:c.kind?kindNote(m,c):m.capabilities.find(k=>k.id===c.capabilities[0]).title,on=active?.includes(c.id)
   art.push(rect(x,top+18,size-16,108,10,on?ink:'#ffffff',on?ink:'#d6e1e4'),rect(x+18,top+39,24,4,2,on?'#ffffff':ink),
    label(x+18,top+70,21,c.title,on?'#ffffff':'#142f41',700),label(x+18,top+98,17,description,on?'#ffffff':ink,500))
  })
 })
 art.push(label(52,h-22,15,implementation?'Each component names the '+implementation.vendor+' product that builds it. This design is a proposal for illustration, not an endorsement.':'Each component lists one business capability it supports, and each system the kind of system it is. Layers group responsibilities, independent of deployment.','#48626d'))
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-labelledby="title desc" font-family="Segoe UI, Arial, sans-serif"><title id="title">${xml(m.title+' · '+subtitle)}</title><desc id="desc">${xml(t.pattern)}</desc>\n${art.join('\n')}\n</svg>\n`
}
