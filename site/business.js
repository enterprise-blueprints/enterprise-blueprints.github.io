// The page builders every model uses, and the list pages for the domain overview, processes, personas and challenges.
// The page title wears the icon its sidebar entry shows.
// Every page of a model starts the same way: the model's name, the page's sidebar icon and title, and a lead.
// The Details panel sits in a column beside the content, as on the diagram pages, so it is in the same
// place on every page. Until an item is selected, it says how to use the page (help).
// An address that names an item opens that item in the inspector.
// A model's own page passes its domain as the kicker, and its icon is the model's.
// A page that lists one kind of item passes that kind as its lead, {kind:'process'}: the lead is then the
// kind's definition, and Details shows how the kind connects to the others.
// help is the page's instructions for Details, or {text,more} to add a section of links below them.
function modelPage(m,model,title,lead,body,focus,help,kicker){
 const itemKind=lead?.kind,more=help?.more
 if(more!==undefined)help=help.text
 if(itemKind)lead=kindDefinition(itemKind)
 document.title=title+' | '+m.title
 const icon=modelViews[model]?.find(([,label])=>label===title)?.[2]||(kicker?sections[model][2]:null)
 const head=`<div class="kicker">${kicker||link(page(m)+'/'+model,sections[model][0]+' Reference Model')}</div><h1>${icon?`<span class="titleIcon">${navIcon(icon)}</span>`:''}${esc(title)}</h1>${lead?`<p class="lead">${esc(lead)}</p>`:''}`
 $('view').innerHTML=`<section class="traceView ${model}"><div class="visualLayout"><div>${head}${body}</div>${inspectorSlot}</div></section>`
 inspector.mount({m,kind:'page',help,more,itemKind})
 inspectFocus(focus)
}
// A page's lead says what its kind of item is, in the words the About page uses.
const kindDefinition=kind=>recordKinds.find(k=>k.kind===kind).definition
// An item's own page holds everything the model records about it, in the same words as its preview in
// Details, so the two never disagree. More can be added here than the preview shows. The page starts with
// its model and the page that lists its kind, then the item's title and kind. Links on the page preview their
// items in Details, as they do everywhere. Returns false when the address names no item, so the caller can go on.
function itemPage(m,url){
 // The page tells the preview it is drawing a full page, so a record leaves its relationships to the diagram.
 const d=inspectRecord(url,{kind:'item'}),k=d&&recordKinds.find(x=>x.kind===d.record)
 if(!k)return false
 // An item has one address. An older one, such as a measure under outcomes/, moves to it.
 if(d.full!==url)globalThis.history?.replaceState?.(history.state,'',d.full)
 const list=kindPages[k.kind],label=modelViews[k.model]?.find(([path])=>path===list)?.[1]
 document.title=d.title+' · '+k.label+' | '+m.title
 updateNavigation(m,list)
 window.scrollTo?.(0,0)
 // A screen with a mockup fills its page with it, and Details starts on what the page would list below it. A component
 // in the experience layer is a workspace: its page starts with its prototype, open on its first screen, whose menu and
 // buttons switch screens in place. Details follows the screen showing, and the component's details follow below.
 const key=d.full.split('/').at(-1)
 const first=k.kind==='component'&&m.referenceModels.experience?.screens?.find(s=>s.component===key)
 const shown=k.kind==='screen'?key:first?.id
 const mockup=shown?screenMockup(m,shown):''
 const workspace=Boolean(first&&mockup)
 const crumbs=[link(page(m)+'/'+k.model,sections[k.model][0]+' Reference Model'),label?`<a class="kindless" data-page href="${page(m)}/${list}">${esc(label)}</a>`:''].filter(Boolean).join(' › ')
 $('view').innerHTML=`<section class="traceView ${k.model}"><div class="visualLayout"><article class="itemPage" id="${esc(d.full.split('/').at(-1))}"><div class="kicker">${crumbs}</div>`+
  `<h1><span class="titleIcon">${navIcon(k.icon)}</span>${esc(d.title)}</h1><p class="itemKind"><span class="kindTag" data-kind="${k.kind}">${esc(d.kind)}</span></p>${k.kind==='implementation'?implementationViews(m,key):''}${mockup?`<div class="mockupHost">${mockup}</div>`:''}${mockup&&!workspace?'':`<div class="itemBody">${d.body}</div>`}${k.kind==='record'?relationshipsOf(m,d.full.split('/data-').at(-1))+lifecycleOf(m,d.full.split('/data-').at(-1)):''}</article>${inspectorSlot}</div></section>`
 if(mockup)inspector.mount({m,kind:'screen',key:shown})
 else inspector.mount({m,kind:'page',help:`This page holds everything the model records about this ${k.label.toLowerCase()}. Select a linked item to preview it here, and open its own page from the preview.`,itemKind:k.kind})
 // An implementation's page draws the architecture with its products. A tile opens its component, which compares the implementations.
 if(k.kind==='implementation'){wireArchitecture(m);wireViewTabs()}
 if(mockup)wireMockup(m,workspace)
 return true
}
// A data record's page draws it with the records it links to: those it refers to on the left, and those that refer
// to it on the right. Each record in the diagram opens in Details, and its full page centers on it.
function relationshipsOf(m,key){
 const ctx=diagramContext(m,'relationships',key)
 return `<h2 class="kindIcon" data-kind="record" id="relationships">Relationships</h2>`+
  `<div class="visualPanel"><div class="visualTools"><span class="mapCaption">${esc(ctx.labels.relationships[1])}</span><a class="secondaryBtn" download="${[slug(m),'relationships',key].join('.')}.svg" href="data:image/svg+xml;charset=utf-8,${encodeURIComponent(librarySVG(ctx))}">Download SVG ↓</a></div>`+
  `<figure><div class="visualScroll" tabindex="0" role="region" aria-label="Relationships of ${esc(ctx.entity.title)}">${librarySVG(ctx,true)}</div></figure></div>`
}
// A data record's page draws the lifecycle that tracks it, if one does: its states, and the transitions that move it.
function lifecycleOf(m,key){
 const life=(m.referenceModels.functional.lifecycles||[]).find(l=>l.entity===key)
 if(!life)return ''
 const ctx=diagramContext(m,'lifecycles',life.id)
 const file=[slug(m),'lifecycles',life.id].join('.')+'.svg'
 return `<h2 class="kindIcon" data-kind="lifecycle" id="lifecycle">Lifecycle</h2>${para(life.description)}`+
  para('Arrows above the states move the record forward, and arrows below send it back. Select a state or transition to see it in Details.')+
  `<div class="visualPanel"><div class="visualTools"><a class="secondaryBtn" download="${file}" href="data:image/svg+xml;charset=utf-8,${encodeURIComponent(librarySVG(ctx))}">Download SVG ↓</a></div>`+
  `<figure><figcaption>${esc(ctx.labels.lifecycles[1])}</figcaption><div class="visualScroll" tabindex="0" role="region" aria-label="${esc(life.title)} lifecycle">${librarySVG(ctx,true)}</div></figure></div>`
}
// Opens a link drawn in a diagram, such as a lifecycle state, in the inspector.
function inspectAnchor(id){
 const a=[...($('view')?.querySelectorAll?.('a')||[])].find(x=>x.getAttribute('href').endsWith('/'+id))
 if(a)inspector.open(a,a.getAttribute('href'))
}
// Opens the card for an item in the inspector, as if its title had been selected.
function inspectFocus(focus){
 const card=focus&&document.getElementById?.(focus),title=card?.matches?.('a')?card:card?.querySelector?.('.itemTitle a')
 if(!title)return
 card.scrollIntoView?.({block:'center'})
 inspector.open(title,title.getAttribute('href'))
}
const recordLink=(m,key)=>key?link(page(m)+'/technical/data-'+key,m.referenceModels.technical.entities.find(e=>e.key===key).title):''

function domainOverview(m,focus){
 const d=m.referenceModels.business.domain
 const glossary=[...d.glossary].sort((a,b)=>a.term.localeCompare(b.term)).map(t=>
  itemCard('term',{id:t.id,title:t.term,href:page(m)+'/domain/'+t.id,highlight:t.id===focus,description:t.definition})).join('')
 // Each background paragraph ends with the sources that support it.
 const cite=ids=>ids.map(id=>{const s=m.sources.find(x=>x.id===id);return `<a href="${esc(s.url)}" rel="noopener" title="${esc(s.title)}">${esc(s.title.split(' · ')[0])}</a>`}).join(', ')
 const help='This page describes the domain before the models: why the work exists, what it covers, where it happens and the words people use. Select a glossary term to see its definition and the record it describes.'
 modelPage(m,'business','Domain overview',d.mission,`
  <div class="prose">${d.background.map(x=>`<p>${esc(x.text)} <span class="cite">Source: ${cite(x.sources)}</span></p>`).join('')}</div>
  <h2>Scope</h2><div class="prose"><h3>In scope</h3>${para(d.includes)}<h3>Out of scope</h3>${para(d.excludes)}</div>
  <h2>Operating environment</h2><div class="prose">${d.environment.map(e=>`<p><strong>${esc(e.title)}.</strong> ${esc(e.description)}</p>`).join('')}</div>
  <h2>An example</h2><div class="prose">${para(m.example)}</div>
  <h2>How agencies differ</h2><div class="prose">${para(m.variation)}</div>
  <h2>Glossary</h2>${itemGrid(glossary)}`,focus,help)
}

// The processes in the usual order of the work: a map of every process and its steps, and a card for each process.
// Each card opens in the inspector, and from there its own page. A chosen persona keeps the processes they take part in.
function processList(m,focus,persona){
 const root=page(m)
 const cards=m.processes.map((p,i)=>[p,i]).filter(([p])=>!persona||p.personas.includes(persona))
  .map(([p,i])=>itemCard('process',{id:p.id,title:p.title,href:root+'/processes/'+p.id,number:i+1,description:p.description})).join('')
 modelPage(m,'functional','Processes',{kind:'process'},mapListPage(m,'processes',persona,focus,para(m.overview)+para('The numbers show the usual order of the work. Agencies may repeat a process or run two at the same time. Optional processes happen only in some cases, and ongoing work runs alongside the rest.')+
  itemGrid(cards)),focus,
  'The Map tab shows every process in order, with its steps and who does each one. The List tab shows a card for each process. Choose a persona to highlight their steps on the map and keep only their processes in the list. Select a process to see its steps, the people who take part and the capabilities it uses. Open its full page to see the process drawn as a swimlane, one row for each person.')
 wireMapList('processes',p=>processList(m,null,p))
}

// The people who take part, grouped by their relationship to the agency, as a map and as cards.
// A chosen process keeps the people who do its steps.
function personaList(m,focus,process){
 const root=page(m),taking=process&&m.processes.find(p=>p.id===process).personas
 const groups=Object.entries(personaKinds).map(([k,label])=>[label,m.personas.filter(p=>p.kind===k&&(!taking||taking.includes(p.id)))]).filter(([,ps])=>ps.length)
 modelPage(m,'functional','Personas',{kind:'persona'},mapListPage(m,'personas',process,focus,
  groups.map(([label,ps])=>`<h2>${label}</h2>`+itemGrid(ps.map(p=>itemCard('persona',{id:p.id,title:p.title,href:root+'/personas/'+p.id,description:p.responsibility})).join(''))).join('')),focus,
  'Both tabs group the personas by their relationship to the agency: the Map tab as tiles and the List tab as cards. Choose a process to highlight the people who do its steps on the map and keep only them in the list. Select a persona to see their goals, the steps they take and the requirements that help them. One person may fill several roles, and job titles vary by agency.')
 wireMapList('personas',p=>personaList(m,null,p))
}

// The capabilities page has the capability map, each group with its capabilities, and a card for each capability
// under its group. A chosen process keeps the capabilities it uses.
function capabilityList(m,focus,process){
 const root=page(m),uses=process&&m.processes.find(p=>p.id===process)?.capabilities
 const groups=m.referenceModels.business.capabilityGroups.map(g=>{
  const caps=g.capabilities.filter(id=>!uses||uses.includes(id))
  return caps.length?`<h2>${esc(g.title)}</h2>`+itemGrid(caps.map(id=>{
   const c=m.capabilities.find(x=>x.id===id)
   return itemCard('capability',{id,title:c.title,href:root+'/capabilities/'+id,highlight:id===focus,description:c.description})
  }).join('')):''
 }).join('')
 modelPage(m,'business','Capabilities',{kind:'capability'},mapListPage(m,'capabilities',process,focus,groups,null,[['tree','Tree','trace']]),focus,
  'The Map tab shows each capability group with its capabilities, and the List tab shows a card for each capability. The Tree tab traces each capability to the outcomes it serves and the components that support it: a capability serves an outcome when one of its requirements moves a measure of that outcome. Select an outcome, capability or component on the tree to see its details and light its trace, what it links to and what those link to in turn, and close Details to clear it. Choose a process to highlight the capabilities it uses and keep only those in the list. Select a capability to see who uses it and why.')
 wireMapList('capabilities',p=>capabilityList(m,null,p))
}

// The challenges page has a map of each challenge and the requirements that answer it, and a card for each
// challenge. A chosen process keeps the challenges with a requirement for one of its steps.
function challengeCatalog(m,focus,process){
 const r=m.referenceModels,root=page(m)
 const shown=c=>!process||c.requirements.some(id=>r.functional.requirements.find(q=>q.id===id).process===process)
 const cards=r.business.challenges.filter(shown).map(c=>itemCard('challenge',{id:c.id,title:c.title,href:root+'/challenges/'+c.id,highlight:c.id===focus,description:c.description})).join('')
 modelPage(m,'business','Business challenges',{kind:'challenge'},mapListPage(m,'challenges',process,focus,cards?itemGrid(cards):para('No challenge has a requirement in this process.')),focus,
  'Every requirement in the model responds to one of these challenges. The Map tab shows each challenge with the requirements that answer it, and the List tab shows a card for each challenge. Choose a process to highlight the requirements for its steps on the map and keep only their challenges in the list. Select a challenge to see why it keeps happening.')
 wireMapList('challenges',p=>challengeCatalog(m,null,p))
}

