// The Screens page: the site map on the Map tab, each experience component with its screens, and on the List tab a
// card for each screen under its component. A chosen persona highlights the screens they use and keeps only those in
// the list.
function screenList(m,focus,persona){
 const e=m.referenceModels.experience,root=page(m),screens=e.screens.filter(s=>!persona||s.personas.includes(persona))
 const groups=m.referenceModels.technical.components.filter(c=>c.layer==='layer.experience').map(c=>{
  const ss=screens.filter(s=>s.component===c.id)
  return ss.length?`<h2 class="kindIcon" data-kind="component">${esc(c.title)}</h2>`+itemGrid(ss.map(s=>itemCard('screen',{id:s.id,title:s.title,href:root+'/screens/'+s.id,highlight:s.id===focus,description:s.purpose})).join('')):''
 }).join('')
 modelPage(m,'experience','Screens',{kind:'screen'},mapListPage(m,'screens',persona,focus,groups||para('This persona uses no screen.')),focus,
  'The Map tab is the site map: each experience component with its screens in navigation order, starting with the screen it opens on. The List tab shows a card for each screen, grouped by component. Choose a persona to highlight the screens they use and keep only those in the list. Select a screen to see its people and the requirements it carries out, or a component to see how each implementation builds it.')
 wireMapList('screens',p=>screenList(m,null,p))
}

// A screen's mockup, drawn from its layout. The frame comes from the model: a top bar with the screen's component and
// the first person who uses it, and a menu of the component's screens. The layout fills the header, main column, aside
// and footer, and each part is drawn by its kind. The menu and any button that names a screen open that screen's page,
// so the mockups click through like a prototype. A part that carries out a requirement has a marker that opens it.
function screenMockup(m,id){
 const r=m.referenceModels,root=page(m),s=r.experience.screens.find(x=>x.id===id)
 if(!s?.layout)return ''
 const c=r.technical.components.find(x=>x.id===s.component),own=r.experience.screens.filter(x=>x.component===c.id)
 const person=m.personas.find(p=>p.id===s.personas[0])
 const req=qid=>r.functional.requirements.find(q=>q.id===qid)
 // A link to another screen of the same workspace carries data-screen, so the workspace's own page can switch to it
 // in place. Elsewhere, and for a screen in another workspace, it opens that screen's page.
 const inside=to=>own.some(x=>x.id===to)?` data-screen="${esc(to)}"`:''
 const go=(to,label,cls)=>`<a class="kindless ${cls}" data-page${inside(to)} href="${root}/screens/${esc(to)}">${esc(label)}</a>`
 const button=(x,i)=>typeof x==='string'?`<button type="button" class="mockBtn${i?'':' primary'}">${esc(x)}</button>`:go(x.to,x.label,'mockBtn'+(i?'':' primary'))
 const lines=n=>Array.from({length:n},(_,i)=>`<span class="mockLine" style="width:${[92,78,85,64][i%4]}%"></span>`).join('')
 const title=x=>x.label?`<p class="mockLabel">${esc(x.label)}</p>`:''
 const draw={
  heading:x=>`<p class="mockTitle">${esc(x.label)}</p>`,
  text:x=>`<p class="mockText">${esc(x.label)}</p>`,
  form:x=>title(x)+(x.items||[]).map(f=>`<label class="mockField">${esc(f)}<input type="text" tabindex="-1"></label>`).join(''),
  table:x=>title(x)+`<div class="mockTable" style="grid-template-columns:repeat(${(x.items||[1]).length},1fr)">${(x.items||[]).map(h=>`<b>${esc(h)}</b>`).join('')}${Array.from({length:3*(x.items||[1]).length},()=>`<span>${lines(1)}</span>`).join('')}</div>`,
  list:x=>title(x)+`<ul class="mockList">${(x.items||[]).map(i=>`<li>${esc(i)}</li>`).join('')}</ul>`,
  buttons:x=>title(x)+`<div class="mockButtons">${(x.items||[]).map(button).join('')}</div>`,
  tabs:x=>`<div class="mockTabs" role="tablist" aria-label="${esc(x.label||'Views')}">${(x.items||[]).map((t,i)=>`<button type="button" role="tab" tabindex="-1" aria-selected="${i===(x.current||0)}">${esc(t)}</button>`).join('')}</div>`,
  steps:x=>title(x)+`<ol class="mockSteps">${(x.items||[]).map((t,i)=>`<li class="${i<(x.current||0)?'done':i===(x.current||0)?'current':''}">${esc(t)}</li>`).join('')}</ol>`,
  notice:x=>`<p class="mockNotice">${esc(x.label)}</p>`,
  upload:x=>`<div class="mockUpload">${esc(x.label||'Attach files')}<small>Drag files here or choose them</small></div>`,
  // A document shows its lines of text, or grey lines standing in for them.
  document:x=>title(x)+`<div class="mockDocument">${x.items?x.items.map(t=>`<p>${esc(t)}</p>`).join(''):lines(8)}</div>`,
  // Each metric is written "value · label", and they sit in a row of tiles.
  metric:x=>title(x)+`<div class="mockMetrics">${(x.items||[]).map(t=>{const [v,...l]=t.split(' · ');return `<div class="mockMetric"><strong>${esc(v)}</strong>${esc(l.join(' · '))}</div>`}).join('')}</div>`,
  // A search box with its filters as chips. The label is the box's placeholder.
  search:x=>`<div class="mockSearch"><input type="search" tabindex="-1" placeholder="${esc(x.label||'Search')}"><span class="mockBtn primary">Search</span></div>`+
   (x.items?`<div class="mockChips">${x.items.map(t=>`<span>${esc(t)} ▾</span>`).join('')}</div>`:''),
  // A month: each item starting with a day number puts an event on that day.
  calendar:x=>{
   const on={};for(const t of x.items||[]){const [d,...e]=t.split(' · ');(on[+d]??=[]).push(e.join(' · '))}
   return title(x)+`<div class="mockCalendar">${['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map(d=>`<b>${d}</b>`).join('')}${Array.from({length:35},(_,i)=>i+1).map(d=>`<span${d>30?' class="out"':''}>${d>30?'':d}${(on[d]||[]).map(e=>`<em>${esc(e)}</em>`).join('')}</span>`).join('')}</div>`
  },
  // Bars, each item written "label · value", scaled to the largest.
  chart:x=>{
   const bars=(x.items||[]).map(t=>{const [l,v]=t.split(' · ');return [l,+v||0]}),top=Math.max(1,...bars.map(b=>b[1]))
   return title(x)+`<div class="mockChart">${bars.map(([l,v])=>`<span>${esc(l)}</span><i style="width:${Math.round(100*v/top)}%"></i><b>${v}</b>`).join('')}</div>`
  },
  // Items before current are ticked. The boxes tick and untick when selected.
  checklist:x=>title(x)+`<ul class="mockChecklist">${(x.items||[]).map((t,i)=>`<li><label><input type="checkbox" tabindex="-1"${i<(x.current||0)?' checked':''}> ${esc(t)}</label></li>`).join('')}</ul>`,
  // An AI agent's suggestions, each with its basis and the buttons that decide it. The agent's name opens its page.
  suggestions:x=>{
   const a=r.technical.components.find(y=>y.id===x.agent)
   return title(x)+`<p class="mockAgent"><svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M11 3l1.9 5.1L18 10l-5.1 1.9L11 17l-1.9-5.1L4 10l5.1-1.9z"/></svg>Suggested by <a href="${root}/technical/${a.id}">${esc(a.title)}</a></p>`+
    `<ul class="mockSuggestions">${(x.items||[]).map(i=>`<li><p>${esc(i.label)}</p><small>Why: ${esc(i.basis)}</small><span class="mockDecide">${[['accepted','Accept'],['changed','Change'],['rejected','Reject']].map(([v,l])=>`<button type="button" tabindex="-1" data-decide="${v}" aria-pressed="false">${l}</button>`).join('')}</span></li>`).join('')}</ul>`
  },
  // Dated events down a line, each written "date · event", newest last.
  timeline:x=>title(x)+`<ol class="mockTimeline">${(x.items||[]).map(t=>{const [d,...e]=t.split(' · ');return `<li><small>${esc(d)}</small>${esc(e.join(' · '))}</li>`}).join('')}</ol>`
 }
 const part=x=>{
  const q=x.requirement&&req(x.requirement)
  return `<div class="mockPart" data-ui="${x.ui}">${q?`<a class="mockReq" href="${root}/functional/${q.id}" title="Carries out: ${esc(q.title)}" aria-label="Carries out: ${esc(q.title)}"></a>`:''}${draw[x.ui](x)}</div>`
 }
 const region=(name,parts)=>parts?`<div class="mock${name}">${parts.map(part).join('')}</div>`:''
 const L=s.layout
 return `<figure class="mockup" aria-label="Mockup of the ${esc(s.title)} screen">`+
  `<div class="mockBar"><strong>${esc(c.title)}</strong><span>${esc(person.title)}</span></div>`+
  `<div class="mockBody"><nav class="mockNav" aria-label="${esc(c.title)} screens">${own.map(x=>`<a class="kindless" data-page data-screen="${x.id}" href="${root}/screens/${x.id}"${x.id===id?' aria-current="page"':''}>${esc(x.title)}</a>`).join('')}</nav>`+
  `<div class="mockScreen">${region('Header',L.header)}<div class="mockCols${L.aside?' withAside':''}">${region('Main',L.main)}${region('Aside',L.aside)}</div>${region('Footer',L.footer)}</div></div>`+
  `<figcaption>A mockup drawn from the screen’s layout, not a design. Use its menu and buttons to move between screens, and select a marker to see the requirement that part carries out.</figcaption></figure>`
}
// Tabs in a mockup switch when selected, and a suggestion's buttons mark it accepted, changed or rejected until
// selected again. Nothing else in a mockup keeps state.
// On a workspace's page (inPlace), its menu and buttons switch the mockup to another of its screens without leaving
// the page, and Details follows the screen showing. Tabs switch on any page.
function wireMockup(m,inPlace){
 const host=document.querySelector?.('.mockupHost')
 if(!host?.addEventListener)return
 host.addEventListener('click',e=>{
  const tab=e.target.closest?.('[role="tab"]')
  if(tab){for(const t of tab.parentElement.children)t.setAttribute('aria-selected',String(t===tab));return}
  const decide=e.target.closest?.('[data-decide]')
  if(decide){
   const li=decide.closest('li'),on=li.dataset.decision!==decide.dataset.decide
   li.dataset.decision=on?decide.dataset.decide:''
   for(const b of decide.parentElement.children)b.setAttribute('aria-pressed',String(on&&b===decide))
   return
  }
  const to=e.target.closest?.('a[data-screen]')
  if(!inPlace||!to||e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return
  e.preventDefault()
  host.innerHTML=screenMockup(m,to.dataset.screen)
  inspector.mount({m,kind:'screen',key:to.dataset.screen})
  host.querySelector('.mockNav [aria-current]')?.focus({preventScroll:true})
 })
}

// The AI agents page: a card for each component in the agents layer, the assistants that suggest, draft and check
// work for people. An agent is not a kind of its own. Each card opens its component, whose page lists the tools,
// skills and knowledge it needs and the person who checks it.
function agentList(m){
 const root=page(m)
 const agents=m.referenceModels.technical.components.filter(c=>c.kind==='agent')
 const cards=list=>itemGrid(list.map(c=>itemCard('component',{id:c.id,title:c.title,href:root+'/technical/'+c.id,description:c.description})).join(''))
 // Agents whose use OMB presumes is high-impact come first, under a heading of their own.
 const high=agents.filter(c=>c.highImpact),rest=agents.filter(c=>!c.highImpact)
 const body=high.length?'<h2>Presumed high-impact</h2>'+cards(high)+(rest.length?'<h2>Other agents</h2>'+cards(rest):''):cards(agents)
 modelPage(m,'experience','AI agents','Assistants that suggest, draft and check work for the people in this domain. Each is a component in the agents layer of the Technical model, and a named person accepts, changes or rejects everything it suggests.',body,null,
  'Each card is an AI agent. Select one to see who it works with, who checks its work and what it never does, then what an implementor needs to build it: the tools it uses, the skills it follows and the knowledge it consults. Its page also shows how each implementation builds it. Agents whose use OMB’s memo M-25-21 presumes is high-impact come first.')
}

// The Workspaces page: a card for each component in the experience layer, the places where people do their work.
// A workspace is not a kind of its own. Each card opens its component, whose page draws its screens.
function workspaceList(m){
 const root=page(m),r=m.referenceModels
 const own=c=>r.experience.screens.filter(s=>s.component===c.id)
 const cards=r.technical.components.filter(c=>c.layer==='layer.experience'&&own(c).length)
  .map(c=>itemCard('component',{id:c.id,title:c.title,href:root+'/technical/'+c.id,description:c.description})).join('')
 modelPage(m,'experience','Workspaces','The places where people do their work. Each is a component in the experience layer of the Technical model, and holds the screens its people use.',itemGrid(cards),null,
  'Each card is a workspace: a component in the experience layer, with the screens its people use. Select a workspace to see its people, its screens and how each implementation builds it. Its own page opens with a clickable prototype of its screens, and its technical details below.')
}
