// Render the generated offline templates in memory and check their cross-model links.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import vm from 'node:vm'
const html=readFileSync(new URL('../dist/index.html',import.meta.url),'utf8')
// The page's data script, then the viewer scripts that follow it. Scripts in the head, such as the theme, aren't needed here.
const scripts=Array.from(html.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/g),x=>({attrs:x[1],body:x[2]}))
const start=scripts.findIndex(x=>x.attrs.includes('id="library"'))
const [published,...code]=scripts.slice(start).map(x=>x.body)
const library=JSON.parse(published)
const data=JSON.stringify(library),{models}=library
const view={innerHTML:''},document={getElementById(id){return id==='view'?view:id==='library'?{textContent:data}:['home','data','about'].includes(id)?{classList:{toggle(){}}}:null}}
const scope={document,location:{hash:'#appeals'},window:{addEventListener(){},scrollTo(){}}}
vm.createContext(scope)
// Run each script on its own, in order, as a browser does, so a script can't use what a later one defines.
for(const body of code)vm.runInContext(body,scope)
// On a wide screen Details can hide to a strip and come back, and the page styles both states.
assert(html.includes('data-collapse')&&html.includes('data-expand')&&html.includes('.detailsCollapsed .visualLayout{'),'Details can hide and come back')
// Every page sits beneath the model that explains it, in this order.
const branchesFor=m=>({
 business:['domain','outcomes','kpis','visuals/capabilities','challenges','business/calculator'],
 functional:['processes','personas','requirements'],
 technical:['components','records','security','implementations'],
 experience:['workspaces',...(m?.referenceModels?.technical.components.some(c=>c.kind==='agent')?['agents']:[]),'screens']
})
const topics=['processes','personas','capabilities','outcomes','architecture','sources']
for(const m of models){
 const modelBranches=branchesFor(m)
 const nav=scope.domainNavigation(m)
 const root='#'+m.id.split('.').at(-1)
 const links=[...nav.matchAll(/data-destination="([^"]*)" href="([^"]+)"/g)]
 // A domain with reference models reaches its processes, personas, capabilities and architecture from its models, not from Browse.
 const expected=['',...(m.referenceModels?Object.entries(modelBranches).flatMap(([k,items])=>[k,...items]):[]),...topics.filter(t=>!m.referenceModels||!['processes','personas','capabilities','outcomes','architecture'].includes(t))]
 assert.deepEqual(links.map(x=>x[1]),expected,m.title)
 assert(nav.includes('class="modelRail"')&&!nav.includes('diagramMenu'))
 const branches=Array.from(nav.matchAll(/<div class="modelBranch">([\s\S]*?)<\/div>/g),match=>
  Array.from(match[1].matchAll(/data-destination="([^"]*)"/g),a=>a[1]))
 assert.deepEqual(branches,m.referenceModels?Object.entries(modelBranches).map(([k,items])=>[k,...items]):[],m.title+' sidebar')
 for(const [,dest,href] of links){
  assert.equal(href,root+(dest?'/'+dest:''))
  assert.equal(scope.currentDestination(m,...dest.split('/')),dest)
 }
 assert.equal(scope.currentDestination(m,'overview'),m.referenceModels?'processes':'')
 if(m.referenceModels){
  // The Processes entry stays selected on the list, on each process's page and on a step.
  assert.equal(scope.currentDestination(m,'processes'),'processes')
  assert.equal(scope.currentDestination(m,'processes',m.processes[0].id),'processes')
  assert.equal(scope.currentDestination(m,'processes',m.processes[0].steps[0].id),'processes')
  assert.equal(scope.currentDestination(m,'technical',m.referenceModels.technical.components[0].id),'components')
  assert.equal(scope.currentDestination(m,'technical','data-'+m.referenceModels.technical.entities[0].key),'records')
 }
}
console.log('Verified stable navigation order and destinations for all '+models.length+' domains.')
// The About page defines every kind of record, and its diagram explains each kind it shows.
scope.location.hash='#about-library'
vm.runInContext('route()',scope)
{
 const about=scope.document.getElementById('view').innerHTML,kinds=vm.runInContext('recordKinds',scope)
 assert(!about.includes('undefined'),'About page')
 // The About page no longer describes parts of a process: a process step is a kind of its own.
 assert(!about.includes('Activity'),'About mentions activities')
 for(const k of kinds){
  assert(about.includes('id="kind-'+k.kind+'"'),'About defines '+k.kind)
  if(k.at)assert(about.includes('data-node="'+k.kind+'"')&&about.includes('data-explain="'+k.kind+'"'),'About diagram shows '+k.kind)
 }
}
let n=0,inspected=0,pagesChecked=0
// The address of every item previewed, so each can be opened as the item's own page.
const fulls=new Set()
function inspect(href,ctx={}){
 const current=scope.location.hash
 const data=scope.inspectRecord(href,ctx)
 assert(data?.title&&data?.body&&data?.full,'No inspector for '+href)
 assert(!JSON.stringify(data).includes('undefined'),href)
 assert.equal(scope.location.hash,current,'Inspection changed route')
 fulls.add(data.full)
 inspected++
 return data
}
for(const model of models){
 const root='#'+model.id.split('.').at(-1)+'/'
 for(const group of ['processes','capabilities','personas','outcomes']){
  for(const record of model[group]||[])inspect(root+group+'/'+record.id)
 }
 for(const cap of model.capabilities){
  inspect('#shared/'+cap.id)
  scope.location.hash='#shared/'+cap.id
  vm.runInContext('route()',scope)
  assert(view.innerHTML.includes(vm.runInContext('esc',scope)(cap.title))&&!view.innerHTML.includes('undefined'),cap.id+' page')
 }
}
// A shared pattern has a preview and a page, and each requirement that adopts it links to it.
for(const p of library.patterns){
 inspect('#shared/'+p.id)
 scope.location.hash='#shared/'+p.id
 vm.runInContext('route()',scope)
 assert(view.innerHTML.includes(p.requirement.rule)&&!view.innerHTML.includes('undefined'),p.id+' page')
 const adopters=models.filter(m=>m.referenceModels?.functional.requirements.some(q=>q.pattern===p.id))
 for(const m of adopters)assert(view.innerHTML.includes('#'+m.id.split('.').at(-1)+'/functional/'+p.requirement.id),p.id+' page lists '+m.title)
 for(const m of adopters)assert(inspect('#'+m.id.split('.').at(-1)+'/functional/'+p.requirement.id).body.includes('#shared/'+p.id),m.title+' '+p.requirement.id+' links to '+p.id)
}
// A shared record has a preview and a page, and each domain's copy of the record links to it.
for(const x of library.sharedRecords||[]){
 assert(inspect('#shared/'+x.id).body.includes(x.fields[0]),x.id+' preview')
 scope.location.hash='#shared/'+x.id
 vm.runInContext('route()',scope)
 assert(!view.innerHTML.includes('undefined'),x.id+' page')
 const holders=models.filter(m=>m.referenceModels?.technical.entities.some(e=>e.key===x.key))
 for(const m of holders){
  const at='#'+m.id.split('.').at(-1)+'/technical/data-'+x.key
  assert(view.innerHTML.includes(at),x.id+' page lists '+m.title)
  assert(inspect(at).body.includes('#shared/'+x.id),m.title+' '+x.key+' links to '+x.id)
 }
}

for(const model of models.filter(m=>m.referenceModels)){
 const slug=model.id.split('.').at(-1)
 const pages = {},modelBranches=branchesFor(model)
 // Every sidebar entry without a slash is a page of its own.
 const ownPages=Object.values(modelBranches).flat().filter(path=>!path.includes('/'))
 for(const k of new Set([...Object.keys(model.referenceModels),'overview','processes','personas','capabilities','outcomes','architecture','sources',...ownPages])){
  scope.location.hash='#'+slug+'/'+k
  vm.runInContext('route()',scope)
  pages[k]=view.innerHTML
  assert(!pages[k].includes('undefined'),k)
  // A sidebar page must render itself, not fall back to the domain's process overview.
  if(ownPages.includes(k))assert(!String(document.title).includes('Process overview'),slug+' '+k+' fell back to the overview')
 }
 for(const [tab,ids] of Object.entries(modelBranches)){
  // A sidebar entry inside a model, such as the benefit calculator, opens a page that holds it.
  for(const path of ids.filter(path=>path.startsWith(tab+'/'))){
   scope.location.hash='#'+slug+'/'+path
   vm.runInContext('route()',scope)
   pages[path]=view.innerHTML
   assert(pages[path].includes('id="'+path.split('/')[1]+'"')&&!pages[path].includes('undefined'),path)
  }
 }
 const tech=model.referenceModels.technical
 // A swimlane is drawn on its process's own page, and a driver tree on its outcome's, rather than among the visuals.
 const routes=['capabilities','relationships',
  ...model.processes.map(p=>'capabilities/'+p.id),
  ...model.processes.map(p=>'swimlanes/'+p.id),
  ...tech.entities.map(e=>'relationships/'+e.key),
  ...model.outcomes.map(x=>'drivers/'+x.id)]
 for(const route of routes){
  const [kind,id]=route.split('/')
  // The Data model page draws the whole model, and a record's own page draws it with the records it links to.
  scope.location.hash='#'+slug+(kind==='swimlanes'?'/processes/'+id:kind==='drivers'?'/outcomes/'+id:kind==='relationships'?(id?'/technical/data-'+id:'/records'):'/visuals/'+route)
  vm.runInContext('route()',scope)
  const html=view.innerHTML
  assert(!html.includes('undefined')&&/class="visualScroll[ "]/.test(html),route)
  // The whole data model pans and zooms.
  if(route==='relationships')for(const z of ['in','out','fit','actual'])assert(html.includes('data-zoom="'+z+'"')&&html.includes('class="visualScroll panZoom"'),'Data model zoom '+z)
  const svg=decodeURIComponent(html.match(/href="data:image\/svg\+xml;charset=utf-8,([^"]+)"/)[1])
  assert(svg.includes('<svg')&&!svg.includes('<a ')&&!svg.includes('NaN'))
  if(kind==='relationships')for(const k of id?[id]:tech.entities.map(e=>e.key))assert(svg.includes('>'+k+'</text>'),route+' draws '+k)
  if(kind==='capabilities'&&id)assert(svg.includes(model.processes.find(p=>p.id===id).title))
  // The Capabilities page keeps its group map on the Map tab and draws the trace map on a Tree tab after the list.
  if(kind==='capabilities')assert(html.indexOf('data-view="map"')<html.indexOf('data-view="list"')&&html.indexOf('data-view="list"')<html.indexOf('data-view="tree"')&&html.split('class="traceMap"').length===2&&!html.slice(0,html.indexOf('id="panel-list"')).includes('traceMap'),route+' has Map, List and Tree tabs')
  // A process's page draws the swimlane of its steps, with the process in its heading.
  if(kind==='swimlanes')assert(html.includes('</span>'+vm.runInContext('esc',scope)(model.processes.find(p=>p.id===id).title)+'</h1>')&&!html.includes('pageTabs'),id)
  if(kind==='swimlanes')for(const s of model.processes.find(p=>p.id===id).steps)assert(svg.includes('>'+s.title.split(' ')[0]),s.id)
  // Every stage, step, measure, state and transition in the diagram must be selectable.
  // An outcome's page draws its driver tree, with the outcome in its heading.
  if(kind==='drivers'){
   assert(html.includes('</span>'+vm.runInContext('esc',scope)(model.outcomes.find(o=>o.id===id).title)+'</h1>'),id)
   const outcome=id,measures=model.measures.filter(x=>x.outcome===outcome)
   for(const x of measures){
    assert(html.includes('href="#'+slug+'/kpis/'+x.id+'"'),x.id)
    for(const q of model.referenceModels.functional.requirements.filter(q=>q.measure===x.id))assert(html.includes('href="#'+slug+'/functional/'+q.id+'"'),q.id)
   }
  }
  const ctx=scope.diagramContext(model,kind==='relationships'&&!id?'datamodel':kind,id)
  assert(!scope.inspectorHome(ctx).includes('undefined'))
  // A page that explains how to use it starts the Details panel with that help.
  assert(scope.inspectorHome({...ctx,help:'How to use it'}).includes('How to use it'))
  const figure=html.match(/<figure>([\s\S]+?)<\/figure>/)[1]
  const hits=[...figure.matchAll(/<a href="(#[^"]+)"/g)]
  assert(hits.length,route)
  if(kind==='swimlanes')for(const s of ctx.path.steps)assert(figure.includes('/processes/'+s.id+'"'),s.id)
  for(const [,href] of hits){
   const info=inspect(href,ctx)
   assert(info,href)
   const step=kind==='swimlanes'&&ctx.path.steps.find(s=>href.endsWith('/processes/'+s.id))
   if(step)assert.equal(info.title,step.title)
   if(kind==='relationships')assert.equal(info.record,'record',href)
  }
  pages['visuals/'+route]=html
 }
 // A step's address opens its process's page, and an old swimlane address moves to the process's page.
 {
  const p=model.processes.at(-1),open=hash=>{scope.location.hash=hash;vm.runInContext('route()',scope);return view.innerHTML}
  assert(open('#'+slug+'/processes/'+p.steps[0].id).includes('</span>'+vm.runInContext('esc',scope)(p.steps[0].title)+'</h1>'),p.steps[0].id)
  assert(open('#'+slug+'/visuals/swimlanes/'+p.id).includes('</span>'+vm.runInContext('esc',scope)(p.title)+'</h1>'),'Old swimlane address')
  // A lifecycle is drawn on the page of the record it tracks, where every state and transition can be selected,
  // and its old address moves there.
  for(const life of model.referenceModels.functional.lifecycles){
   const html=open('#'+slug+'/technical/data-'+life.entity)
   assert(html.includes('id="lifecycle"')&&html.includes('class="visualScroll"'),life.id)
   for(const x of [life,...life.states,...life.transitions]){
    if(x!==life)assert(html.includes('href="#'+slug+'/functional/'+x.id+'"'),x.id)
    inspect('#'+slug+'/functional/'+x.id)
   }
   assert(open('#'+slug+'/visuals/lifecycles/'+life.id).includes('id="lifecycle"'),'Old lifecycle address')
  }
  // The story map and traceability matrix moved to the Requirements page.
  for(const old of ['storymap','traceability'])assert(open('#'+slug+'/'+old).includes('Requirements</h1>'),old)
  // A process card opens the inspector like any other, and the inspector's full page is the process's page.
  assert(!open('#'+slug+'/processes').includes('data-page'),'Process cards open the inspector')
  assert.equal(inspect('#'+slug+'/processes/'+p.id).full,'#'+slug+'/processes/'+p.id)
 }
 // The Components map is the logical architecture. A chosen process fills the components it relies on and leaves out
 // the layers without one, and keeps only those components in the list. The Security page does the same for controls.
 assert(pages.components.includes('Logical architecture')&&pages.components.includes('id="architectureView"'))
 // Before a component is selected, Details on the Components page offers each whole implementation.
 {
  const inspector=vm.runInContext('inspector',scope),mount=inspector.mount
  let mounted
  inspector.mount=c=>{mounted=c;mount(c)}
  vm.runInContext('componentList',scope)(model,null,null)
  inspector.mount=mount
  const home=scope.inspectorHome(mounted)
  for(const x of tech.implementations)assert(home.includes('<a data-page href="#'+slug+'/implementations/'+x.id+'">'),'Components offers '+x.id)
 }
 for(const p of model.processes){
  const uses=scope.componentsOf(model,p),esc=vm.runInContext('esc',scope)
  assert(uses.length,p.id+' relies on no component')
  vm.runInContext('componentList',scope)(model,null,p.id)
  const html=view.innerHTML,map=html.match(/id="architectureView"[\s\S]*?<\/section>/)[0]
  for(const c of tech.components){
   assert.equal(map.includes('archTile active" data-node="'+c.id+'"'),uses.includes(c.id),p.id+' '+c.id)
   assert.equal(html.includes('data-kind="component" id="'+c.id+'"'),uses.includes(c.id),p.id+' card '+c.id)
  }
  vm.runInContext('securityPrivacy',scope)(model,null,p.id)
  for(const c of tech.controls)assert.equal(view.innerHTML.includes('data-kind="control" id="'+c.id+'"'),c.components.some(id=>uses.includes(id)),p.id+' '+c.id)
 }
 // An implementation's page draws the architecture with the product for each component, and lists how to build each
 // one. A component's preview compares every implementation.
 for(const x of tech.implementations){
  const esc=vm.runInContext('esc',scope)
  scope.location.hash='#'+slug+'/implementations/'+x.id
  vm.runInContext('route()',scope)
  const html=view.innerHTML,map=html.match(/id="architectureView"[\s\S]*?<\/section>/)[0]
  assert(html.includes(esc(x.title)+'</h1>')&&!html.includes('undefined'),x.id)
  assert(map.includes('data-implementation="'+x.id+'"'),x.id+' tiles open the component in this implementation')
  // Every implementation has a Deployment tab: every node, each component as a link that opens it in this
  // implementation, and every connection in the numbered list.
  {
   const deploy=html.match(/id="deploymentView"[\s\S]*?<\/section>/)?.[0]
   assert(deploy&&html.includes('id="tab-deployment"'),x.id+' has a Deployment tab')
   for(const n of x.nodes)assert(deploy.includes(esc(n.title)),x.id+' draws '+n.id)
   for(const b of x.bindings)assert(deploy.includes('implementations/'+x.id+'/'+b.component+'"'),x.id+' links '+b.component+' in its deployment')
   for(const c of x.connections)assert(deploy.includes(esc(c.method)),x.id+' lists '+c.method)
  }
  for(const b of x.bindings){
   assert(map.includes('data-node="'+b.component+'"')&&map.includes('<small>'+esc(b.product)+'</small>'),x.id+' '+b.component)
   assert(html.includes(esc(b.implementation)),x.id+' says how to build '+b.component)
   // A component opened from the implementation shows how this design builds it, not the comparison, and its full
   // page is the component's own.
   const info=inspect('#'+slug+'/implementations/'+x.id+'/'+b.component)
   assert(html.includes('href="#'+slug+'/implementations/'+x.id+'/'+b.component+'"'),x.id+' links '+b.component+' in context')
   assert(info.body.includes('In this implementation')&&info.body.includes(esc(b.implementation))&&!info.body.includes('How each implementation builds it'),x.id+' '+b.component)
   assert.equal(info.full,'#'+slug+'/technical/'+b.component)
   assert.equal(info.record,'component')
  }
 }
 for(const c of tech.components){
  const info=inspect('#'+slug+'/technical/'+c.id)
  // Each design's entry opens this component as that design builds it, and that preview leads to the whole design.
  for(const x of tech.implementations){
   assert(info.body.includes('/implementations/'+x.id+'/'+c.id+'"'),c.id+' compares '+x.id)
   assert(inspect('#'+slug+'/implementations/'+x.id+'/'+c.id).body.includes('/implementations/'+x.id+'"'),c.id+' in '+x.id+' links the whole implementation')
  }
 }
 // The Architecture and Entity relationships pages moved to Components and Data model.
 {
  const open=hash=>{scope.location.hash=hash;vm.runInContext('route()',scope);return view.innerHTML}
  for(const old of ['layers','interfaces','integrations'])assert(open('#'+slug+'/technical/'+old).includes('id="architectureView"'),old)
  assert(open('#'+slug+'/technical/entities').includes('Data model</h1>'),'Old data model address')
  assert(open('#'+slug+'/visuals/relationships').includes('Data model</h1>'),'Old relationship diagram address')
  const e=tech.entities.at(-1)
  assert(open('#'+slug+'/visuals/relationships/'+e.key).includes('>'+e.key+'</text>'),'Old relationship address')
 }
 // Experience: the Screens map is the site map, with a group for each experience component that opens it in Details.
 // A chosen persona fills the screens they use and keeps only those cards. An experience component lists its people and
 // screens, and its page draws its screens. Each screen names its component. Journeys folded into the processes
 // in format 0.31.0, so an old journey address opens its persona, whose steps are their path.
 {
  const x=model.referenceModels.experience,esc=vm.runInContext('esc',scope)
  const open=hash=>{scope.location.hash=hash;vm.runInContext('route()',scope);return view.innerHTML}
  const site=open('#'+slug+'/screens')
  const experience=tech.components.filter(c=>c.layer==='layer.experience')
  for(const c of experience)assert(site.includes('href="#'+slug+'/technical/'+c.id+'"'),'Site map opens '+c.id)
  for(const s of x.screens)assert(site.includes('href="#'+slug+'/screens/'+s.id+'"'),'Site map draws '+s.id)
  for(const p of model.personas){
   vm.runInContext('screenList',scope)(model,null,p.id)
   const html=view.innerHTML
   for(const s of x.screens)assert.equal(html.includes('data-kind="screen" id="'+s.id+'"'),s.personas.includes(p.id),p.id+' card '+s.id)
  }
  // The Workspaces page has a card for each experience component, which opens it. Old workspace addresses open it.
  const spaces=open('#'+slug+'/workspaces')
  assert(spaces.includes('Workspaces</h1>'),'Workspaces page')
  for(const c of experience)assert(spaces.includes('data-kind="component" id="'+c.id+'"')&&spaces.includes('href="#'+slug+'/technical/'+c.id+'"'),'Workspaces card '+c.id)
  for(const old of ['ia','workspaces/workspace.portal'])assert(open('#'+slug+'/'+old).includes('Workspaces</h1>'),'Old address '+old)
  // The AI agents page has a card for each agent. An agent's details name who checks it and what it never does, then
  // its tools, each opening its component, its skills and its knowledge.
  const agents=tech.components.filter(c=>c.kind==='agent')
  if(agents.length){
   const list=open('#'+slug+'/agents')
   assert(list.includes('AI agents</h1>'),'AI agents page')
   for(const c of agents){
    assert(list.includes('data-kind="component" id="'+c.id+'"'),'AI agents card '+c.id)
    const info=inspect('#'+slug+'/technical/'+c.id).body,esc=vm.runInContext('esc',scope)
    for(const h of ['Who checks it','What it never does','Tools','Skills','Knowledge'])assert(info.includes('>'+h+'<'),c.id+' details '+h)
    assert.equal(info.includes('>High-impact AI<'),!!c.highImpact,c.id+' high-impact mark')
    // Every agent but a public guide links to the calculation of the time it saves, which names it.
    for(const v of model.valueModels.filter(v=>v.agent===c.id)){
     assert(info.includes(esc(v.title)),c.id+' benefit calculation')
     const calc=pages['business/calculator'],at=calc.indexOf('id="'+v.id+'"')
     assert(at>0&&calc.indexOf('href="#'+slug+'/technical/'+c.id+'"',at)>at,v.id+' names its agent')
    }
    if(c.highImpact)assert(list.indexOf('<h2>Presumed high-impact</h2>')<list.indexOf('id="'+c.id+'"')&&(!list.includes('<h2>Other agents</h2>')||list.indexOf('id="'+c.id+'"')<list.indexOf('<h2>Other agents</h2>')),c.id+' listed as high-impact')
    for(const t of c.tools)assert(info.includes(esc(t.title))&&info.includes('href="#'+slug+'/technical/'+t.component+'"'),c.id+' tool '+t.title)
    for(const k of [...c.skills,...c.knowledge])assert(info.includes(esc(k.title)),c.id+' '+k.title)
   }
  }
  for(const c of experience){
   const own=x.screens.filter(s=>s.component===c.id),info=inspect('#'+slug+'/technical/'+c.id)
   for(const s of own)assert(info.body.includes('/screens/'+s.id+'"'),c.id+' lists '+s.id)
   for(const p of new Set(own.flatMap(s=>s.personas)))assert(info.body.includes('/personas/'+p+'"'),c.id+' names '+p)
   // A workspace's page opens with its prototype on its first screen, whose menu switches to each of its screens in
   // place, and keeps the component's details below.
   const url='#'+slug+'/technical/'+c.id,html=open(url)
   assert.equal(inspect(url).full,url,c.id+' full page')
   assert(html.includes('<div class="mockupHost"><figure class="mockup" aria-label="Mockup of the '+esc(own[0].title)+' screen">')&&html.includes('class="itemBody"')&&!html.includes('undefined'),c.id+' page')
   for(const s of own)assert(html.includes('data-screen="'+s.id+'" href="#'+slug+'/screens/'+s.id+'"'),c.id+' menu has '+s.id)
  }
  for(const s of x.screens)assert(inspect('#'+slug+'/screens/'+s.id).body.includes('/technical/'+s.component+'"'),s.id+' names its component')
  {const other=open('#'+slug+'/technical/'+tech.components.find(c=>c.layer!=='layer.experience').id);assert(!other.includes('id="screens"')&&!other.includes('class="mockup"'),'Only experience components draw screens')}
  // A screen with a layout draws its mockup: the component's menu, every part, a marker for each requirement and a link
  // for each button that opens a screen. A screen without one draws none.
  for(const s of x.screens){
   const html=open('#'+slug+'/screens/'+s.id),parts=Object.values(s.layout||{}).flat()
   assert.equal(html.includes('class="mockup"'),!!s.layout,s.id+' mockup')
   if(!s.layout)continue
   assert.equal(html.split('class="mockPart"').length-1,parts.length,s.id+' draws every part')
   for(const o of x.screens.filter(o=>o.component===s.component))assert(html.includes('href="#'+slug+'/screens/'+o.id+'"'),s.id+' menu has '+o.id)
   for(const p of parts){
    if(p.requirement)assert(html.includes('href="#'+slug+'/functional/'+p.requirement+'"'),s.id+' marks '+p.requirement)
    for(const to of (p.items||[]).map(i=>i.to).filter(Boolean))assert(html.includes('href="#'+slug+'/screens/'+to+'"'),s.id+' opens '+to)
    if(p.ui==='suggestions'){
     const esc=vm.runInContext('esc',scope),agent=tech.components.find(c=>c.id===p.agent)
     assert(html.includes('href="#'+slug+'/technical/'+agent.id+'">'+esc(agent.title)+'</a>'),s.id+' names its agent')
     for(const i of p.items)assert(html.includes(esc(i.label))&&html.includes('Why: '+esc(i.basis)),s.id+' suggestion '+i.label)
     assert.equal(html.split('data-decide="accepted"').length-1,p.items.length,s.id+' decides each suggestion')
    }
   }
   assert(!html.includes('undefined'),s.id+' mockup text')
  }
  const traveler=model.personas.find(p=>p.kind==='party')||model.personas[0]
  assert(open('#'+slug+'/journeys').includes('Personas</h1>'),'Old journeys address')
  assert(open('#'+slug+'/journeys/journey.'+traveler.id.slice(5)).includes(esc(traveler.title)+'</h1>'),'Old journey address')
  for(const st of scope.stepsOf(model).filter(st=>st.persona===traveler.id))assert(inspect('#'+slug+'/personas/'+traveler.id).body.includes('/processes/'+st.id+'"'),traveler.id+' lists '+st.id)
 }
 // Every process step opens as a step, names its process and persona, and lists its tasks and requirements.
 for(const p of model.processes)for(const s of p.steps){
  const step=inspect('#'+slug+'/processes/'+s.id)
  assert.equal(step.kind,'Process step');assert.equal(step.record,'step');assert.equal(step.title,s.title)
  assert(step.body.includes('/processes/'+p.id+'"')&&step.body.includes('/personas/'+s.persona+'"'),s.id)
  for(const q of model.referenceModels.functional.requirements.filter(q=>q.step===s.id))assert(step.body.includes('/functional/'+q.id+'"'),s.id+' lists '+q.id)
  for(const t of s.tasks||[])assert(step.body.includes(vm.runInContext('esc',scope)(t)),s.id+' task')
 }
 assert.equal(inspect('#'+slug+'/processes/'+model.processes[0].id).record,'process')
 // Every link to a record shows an icon for its kind.
 const ids=new Set(),walk=v=>{if(Array.isArray(v))v.forEach(walk);else if(v&&typeof v==='object'){if(typeof v.id==='string')ids.add(v.id);Object.values(v).forEach(walk)}}
 walk(model)
 for(const [k,html] of Object.entries(pages))for(const [,href] of html.matchAll(/href="(#[^"]+)"/g)){
  const id=href.split('/').at(-1)
  if(ids.has(id)&&!href.includes('/visuals/')&&id!==model.referenceModels.technical.id)assert(scope.kindOf(href),k+' links to '+href+', which has no record kind in site/kinds.mjs')
 }
 // Every core record a page lists shows as an item card of its kind. Records inside another, such as steps,
 // measures, states and transitions, appear in their parent's inspector and diagrams instead. Lifecycles are
 // drawn as diagrams.
 {
  const r=model.referenceModels,all=Object.values(pages).join('')
  const lists={persona:model.personas,process:model.processes,capability:model.capabilities,challenge:r.business.challenges,
   term:r.business.domain.glossary,outcome:model.outcomes,measure:model.measures,
   record:r.technical.entities.map(e=>({id:'data-'+e.key})),component:r.technical.components,integration:r.technical.integrations.filter(x=>x.id),control:r.technical.controls.filter(x=>x.id),implementation:r.technical.implementations,
   requirement:r.functional.requirements,screen:r.experience.screens}
  for(const [kind,xs] of Object.entries(lists))for(const x of xs)assert(all.includes('data-kind="'+kind+'" id="'+x.id+'"'),'No '+kind+' card for '+x.id)
  // A card holds its kind, its title and one description, and nothing else: the inspector has the rest.
  for(const [,card] of all.matchAll(/<article class="itemCard[^>]*>([\s\S]*?)<\/article>/g)){
   const rest=card.replace(/<header class="itemHead">[\s\S]*?<\/header>/,'').replace(/<h3 class="itemTitle">[\s\S]*?<\/h3>/,'').replace(/^<p>[^<]*<\/p>$/,'')
   assert.equal(rest,'',slug+' card holds more than a title and description: '+card.slice(0,120))
  }
 }
 for(const tab of ['challenges'])for(const x of model.referenceModels.business[tab]||[]){
  assert(pages[tab].includes('id="'+x.id+'"'),x.id)
  assert.equal(inspect('#'+slug+'/'+tab+'/'+x.id).title,x.title)
 }
 // Each outcome has a card on the Outcomes page, and each of its measures a row in the KPI catalog.
 for(const o of model.outcomes){
  assert(pages.outcomes.includes('data-kind="outcome" id="'+o.id+'"'),o.id)
  const info=inspect('#'+slug+'/outcomes/'+o.id)
  // The outcome map and the driver trees used to have their own addresses. Both open the outcome's page now.
  for(const old of ['/outcomemap/','/visuals/drivers/','/kpis/']){
   scope.location.hash='#'+slug+old+o.id
   vm.runInContext('route()',scope)
   assert(view.innerHTML.includes('class="visualScroll"')&&view.innerHTML.includes(vm.runInContext('esc',scope)(o.title)+'</h1>'),'Old address '+old+o.id)
  }
  assert.equal(info.title,o.title);assert.equal(info.record,'outcome')
  for(const x of model.measures.filter(x=>x.outcome===o.id)){
   assert(pages.kpis.includes('id="'+x.id+'"')&&info.body.includes('/kpis/'+x.id+'"'),x.id)
   const kpi=inspect('#'+slug+'/kpis/'+x.id)
   assert.equal(kpi.title,x.measure);assert.equal(kpi.record,'measure')
  }
 }
 for(const term of model.referenceModels.business.domain?.glossary||[]){
  assert(pages.domain.includes('id="'+term.id+'"'),term.id)
  assert.equal(inspect('#'+slug+'/domain/'+term.id).title,term.term)
 }
 for(const q of model.referenceModels.functional.requirements){
  const body=inspect('#'+slug+'/functional/'+q.id).body
  // A requirement links to each source it cites, and shows no Sources section when it cites none.
  assert.equal(body.includes('<h3>Sources</h3>'),!!q.sources,q.id+' sources')
  for(const id of q.sources||[])assert(body.includes('href="'+vm.runInContext('esc',scope)(model.sources.find(s=>s.id===id).url)+'"'),q.id+' links to '+id)
  // A use case's old address moves to its requirement.
  scope.location.hash='#'+slug+'/usecases/use.'+q.id.slice(4)
  vm.runInContext('route()',scope)
  assert(view.innerHTML.includes('<h1')&&view.innerHTML.includes(vm.runInContext('esc',scope)(q.title)),'Old use case address for '+q.id)
 }
 for(const [name,page] of Object.entries(pages)){
   for(const [,dest,key] of page.matchAll(/href="#[a-z]+\/([a-zA-Z]+)\/([^"]+)"/g)){
    if(dest==='visuals'){assert(routes.includes(key),key);n++;continue}
    if(dest==='business'&&key==='calculator'){assert(pages['business/calculator'].includes('id="calculator"'));n++;continue}
    // A link to an item must name one the Details panel can preview, which is also what its own page shows.
    if(scope.kindOf('#'+slug+'/'+dest+'/'+key)){inspect('#'+slug+'/'+dest+'/'+key);n++;continue}
    // The relationship diagram links each record it draws, which centers the diagram on that record.
    if(dest==='records'){assert(tech.entities.some(e=>e.key===key),key);n++;continue}
    assert(pages[dest].includes('id="'+key+'"'),slug+' '+name+' -> '+dest+'/'+key)
    n++
   }
 }
}
// Every item previewed has a page of its own at its preview's full address. A process's page draws its swimlane,
// and an outcome's its driver tree. An item page names its kind and holds the preview's sections.
for(const full of fulls){
 // Overview domains have no reference models, so their items open on the domain's own pages instead.
 if(!models.find(x=>'#'+x.id.split('.').at(-1)===full.split('/')[0])?.referenceModels)continue
 const record=scope.kindOf(full)?.kind,preview=scope.inspectRecord(full)
 scope.location.hash=full
 vm.runInContext('route()',scope)
 const html=view.innerHTML
 assert(!html.includes('undefined'),full)
 assert.equal(scope.location.hash,full,full+' is not its item\'s own address')
 if(['process','outcome'].includes(record)){assert(html.includes('class="visualScroll"'),full);pagesChecked++;continue}
 assert(html.includes('class="itemPage"')&&html.includes('data-kind="'+record+'">'),full+' has no item page')
 assert(html.includes(vm.runInContext('esc',scope)(preview.title)+'</h1>'),full+' title')
 pagesChecked++
}
console.log('Verified '+inspected+' inspector previews, '+n+' section links and '+pagesChecked+' item pages across all '+models.filter(x=>x.referenceModels).length+' core domains.')

