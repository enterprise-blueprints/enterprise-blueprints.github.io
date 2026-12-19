// The Components page: the logical architecture on the Map tab, and on the List tab a card for each component under
// its layer, then the integrations between them. A chosen process keeps the components it relies on, and the
// integrations that reach them.
function componentList(m,focus,process){
 const t=m.referenceModels.technical,root=page(m),uses=componentsOf(m,m.processes.find(p=>p.id===process))
 const layers=t.layers.map(l=>{
  const cs=t.components.filter(c=>c.layer===l.id&&(!uses||uses.includes(c.id)))
  return cs.length?`<h2>${esc(l.title)}</h2>`+itemGrid(cs.map(c=>itemCard('component',{id:c.id,title:c.title,href:root+'/technical/'+c.id,highlight:c.id===focus,description:c.description})).join('')):''
 }).join('')
 const links=t.integrations.filter(x=>!uses||uses.includes(x.fromComponent)||uses.includes(x.toComponent))
 const integrations=links.length?'<h2>Integrations</h2>'+itemGrid(links.map(x=>itemCard('integration',{id:x.id,title:integrationTitle(t,x),href:root+'/technical/'+x.id,highlight:x.id===focus,description:x.exchange})).join('')):''
 modelPage(m,'technical','Components',{kind:'component'},mapListPage(m,'components',process,focus,layers+integrations,architectureView(m,process)),focus,
  {text:'The Map tab shows the logical architecture: each layer with its components. The List tab shows a card for each component, then the integrations between them. Choose a process to highlight the components it relies on, those that support its capabilities or carry out its requirements, and keep only those in the list. Select a component to see its capabilities, requirements and records, and how each implementation builds it.',
   // The domain's architecture principles come first, then the whole architecture built with one vendor's products,
   // on each implementation's page.
   more:(t.principles?`<h3>Architecture principles</h3><ul class="principles">${t.principles.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:'')+(t.implementations?.length?`<h3>See it built with one vendor’s products</h3><div class="inspectList">${t.implementations.map(x=>`<a data-page href="${root}/implementations/${x.id}">${esc(x.title)}</a>`).join('')}</div>`:'')})
 wireMapList('components',p=>componentList(m,null,p))
 wireArchitecture(m)
}

// The Security and privacy page: the controls grouped by what they protect against, as a map and as cards.
// A chosen process keeps the controls that protect a component it relies on.
function securityPrivacy(m,focus,process){
 const t=m.referenceModels.technical,root=page(m),uses=componentsOf(m,m.processes.find(p=>p.id===process))
 const groups=controlFamilies.map(([k,title])=>{
  const cs=t.controls.filter(c=>c.family===k&&(!uses||c.components.some(id=>uses.includes(id))))
  return cs.length?`<h2>${title}</h2>${itemGrid(cs.map(c=>itemCard('control',{id:c.id,title:c.title,href:root+'/security/'+c.id,highlight:c.id===focus,description:c.description})).join(''))}`:''
 }).join('')
 modelPage(m,'technical','Security and privacy',{kind:'control'},mapListPage(m,'security',process,focus,groups||para('No control protects a component this process relies on.')),focus,
  'Both tabs group the controls by what they protect against. Choose a process to highlight the controls that protect the components it relies on, and keep only those in the list. Each control names what goes wrong without it, the components it applies to and a test a team can run. Select a control to see its details.')
 wireMapList('security',p=>securityPrivacy(m,null,p))
}

// The Implementations page: a card for each way a vendor's products could build the whole architecture, under its
// vendor, since one vendor can offer several. An implementation's own page draws the architecture with its products.
function implementationList(m,focus){
 const t=m.referenceModels.technical,root=page(m)
 const vendors=[...new Set(t.implementations.map(x=>x.vendor))]
 const body=vendors.map(v=>`<h2>${esc(v)}</h2>`+itemGrid(t.implementations.filter(x=>x.vendor===v).map(x=>itemCard('implementation',{id:x.id,title:x.title,href:root+'/implementations/'+x.id,highlight:x.id===focus,description:x.description})).join(''))).join('')+
  para('Each implementation is a proposal for illustration, not an endorsement. An agency confirms the authorization, licensing and limits of each product before it chooses one.')
 modelPage(m,'technical','Implementations',{kind:'implementation'},body,focus,
  'Each card is one way a vendor’s products could build every component in the logical architecture. Select a card to see the product for each component and how to build it, then open its full page to see the architecture drawn with those products. A component’s own Details compares how each implementation builds it.')
 inspectFocus(focus)
}
