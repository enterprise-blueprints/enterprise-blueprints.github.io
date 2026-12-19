// Keep the same navigation elements mounted when only the content changes.
const domainTopics={overview:'Process overview',processes:'Processes',personas:'Personas',capabilities:'Capabilities',outcomes:'Outcomes',architecture:'Architecture overview',sources:'Further reading'}
// A view belongs to one model, whether it has its own route or targets a section.
const modelViews={
 business:[
  ["domain","Domain overview","M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"],
  ["outcomes","Outcomes","M4 12h4M8 6v12M8 6h4M8 18h4M12 4h8v4h-8zM12 16h8v4h-8zM4 10h0"],
  ["kpis","KPI catalog","M4 19V9M9 19V5M14 19v-7M19 19V8M3 21h18"],
  ["visuals/capabilities","Capabilities","M3 4h18v5H3zM3 13h8v7H3zM15 13h6v7h-6z"],
  ["challenges","Business challenges","M12 3 2 20h20zM12 10v4M12 17v.5"],
  ["business/calculator","Benefit calculator","M6 3h12v18H6zM9 7h6M9 11h1M12 11h1M15 11h0M9 14h1M12 14h1M9 17h1M12 17h1M15 14v3"]
 ],
 functional:[
  ["processes","Processes","M5 4a2 2 0 1 0 0 .01M5 12a2 2 0 1 0 0 .01M5 20a2 2 0 1 0 0 .01M5 6v4M5 14v4M10 4h10M10 12h10M10 20h10"],
  ["personas","Personas","M9 8a3 3 0 1 0 0-.01M3 20c0-3 3-5 6-5s6 2 6 5M17 9a2.5 2.5 0 1 0 0-.01M15.5 14.5c3 0 5.5 1.5 5.5 4.5"],
  ["requirements","Requirements","M4 4h16v16H4zM8 12l3 3 5-6"]
 ],
 technical:[
  ["components","Components","M2 8l10-5 10 5-10 5zM2 12l10 5 10-5M2 16l10 5 10-5"],
  ["records","Data model","M2 4h7v6H2zM15 14h7v6h-7zM9 7h9v7M5 10v7h10"],
  ["security","Security and privacy","M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6zM9 12l2 2 4-4"],
  ["implementations","Implementations","M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.4-.4-2.4z"]
 ],
 experience:[
  ["workspaces","Workspaces","M4 4h6v5H4zM14 4h6v5h-6zM9 15h6v5H9zM7 9v3h10V9M12 12v3"],
  ["agents","AI agents","M11 3l1.9 5.1L18 10l-5.1 1.9L11 17l-1.9-5.1L4 10l5.1-1.9zM18 14l.9 2.1L21 17l-2.1.9L18 20l-.9-2.1L15 17l2.1-.9z"],
  ["screens","Screens","M3 4h18v12H3zM8 20h8M12 16v4M7 8h6M7 11h10"]
 ]
}
// Some views need content that not every domain has yet.
const viewNeeds={
 'screens':r=>r.experience.screens,
 'workspaces':r=>r.experience.screens,
 'agents':r=>r.technical.components.some(c=>c.kind==='agent'),
 'security':r=>r.technical.controls[0].id,
 'implementations':r=>r.technical.implementations,
 'challenges':r=>r.business.challenges,
 'domain':r=>r.business.domain
}
// What a reader finds on each page, for the page cards on a model's own page.
const pageSummaries={
 "domain":"What the work is, why it exists, what it covers and the words people use.",
 "visuals/capabilities":"What the organization must be able to do, grouped and mapped to the processes that use it.",
 "processes":"The stages of the work in their usual order, each drawn as a swimlane of its steps.",
 "personas":"The people who take part, grouped by their relationship to the agency.",
 "challenges":"The problems people face today, with their causes and the requirements that respond.",
 "outcomes":"The results the agency exists to deliver. Each outcome's page draws its driver tree: the measures that show progress and the requirements that move them.",
 "kpis":"Every measure, grouped by the outcome it shows progress toward, with its formula, unit, frequency and data records in Details.",
 "business/calculator":"Estimates of the staff time the solution could recover in a year, from time saved on a task and rework avoided.",
 "requirements":"Everything the solution must do, grouped by the process it helps with, with its user story and acceptance criteria.",
 "components":"The logical architecture: the components in each layer and the integrations between them.",
 "records":"The information the solution keeps, drawn as one diagram of every record and the references between them.",
 "security":"The controls that protect the solution and the personal information it holds.",
 "implementations":"Ways a vendor's products could build every component, each drawn as the architecture with its products.",
 "workspaces":"The places where people do their work: each component in the experience layer, with the people who use it and its screens.",
 "agents":"Assistants that suggest, draft and check work for people, each with the tools, skills and knowledge it needs and the person who checks it.",
 "screens":"The site map: every screen, grouped by the experience component it belongs to, with the people who use it."
}
const hasView=(m,path)=>!viewNeeds[path]||Boolean(m.referenceModels&&viewNeeds[path](m.referenceModels,m))
const viewParents=new Map(Object.entries(modelViews).flatMap(([model,children])=>children.map(([path])=>[path,model])))
// The Processes page and each process's own page share the sidebar's Processes icon.
function processHeading(m,title='Processes',kicker){
 const root=page(m),icon=modelViews.functional.find(([path])=>path==='processes')[2]
 return `<div class="kicker">${kicker||link(root+'/functional',sections.functional[0]+' Reference Model')}</div><h1 class="topicHeading"><span class="titleIcon functional">${navIcon(icon)}</span>${esc(title)}</h1>`
}
const navIcon=d=>`<svg width="19" height="19" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.8"><path d="${d}"/></svg>`

function domainNavigation(m){
 const root=page(m)
 const item=(target,label,icon='')=>`<a data-destination="${target}" href="${root}${target?'/'+target:''}">${icon}${esc(label)}</a>`
 const start=item('','Overview',navIcon('M3 11 12 3l9 8v10h-6v-7H9v7H3z'))
 // A domain with reference models reaches its processes, personas and capabilities from the Business model.
 const details=Object.entries(domainTopics).filter(([id])=>m.referenceModels?!['overview','processes','personas','capabilities','outcomes','architecture'].includes(id):id!=='overview').map(([id,label])=>item(id,label)).join('')
 const menu=(id,label,links,extra='')=>`<div class="navSet ${id}">
  <button type="button" aria-controls="${id}" aria-expanded="false">${label}${navIcon('m6 9 6 6 6-6')}</button>
  ${extra}<div id="${id}" class="navLinks">${links}</div></div>`
 const browse=menu('browseMenu','Browse',details,m.referenceModels?'':'<span class="kicker">Domain topics</span>')
 const models=Object.entries(sections).map(([id,[title]])=>{
  const children=(modelViews[id]||[]).filter(([path])=>hasView(m,path))
  const subitems=children.map(([path,label,icon])=>'<li>'+item(path,label,navIcon(icon))+'</li>').join('')
  return `<div class="modelBranch">${item(id,title,medal(id))}${subitems?`<ul aria-label="${esc(title)} views">${subitems}</ul>`:''}</div>`
 }).join('')
 const primary=m.referenceModels?menu('modelMenu','Models',models,'<span class="kicker">Reference models</span>'):''
 return `<div class="wrap navRows${m.referenceModels?'':' brief'}"><div class="modelRail">${start}${primary}${browse}</div></div>`
}

function currentDestination(m,tab,focus){
 if(!tab||tab==='models')return ''
 if(tab==='overview'&&!m.referenceModels)return ''
 if(m.referenceModels&&tab==='overview')return 'processes'
 if(m.referenceModels&&tab==='capabilities')return 'visuals/capabilities'
 // Pages with their own sidebar entry, such as requirements, are their own destination.
 if(!tab.includes('/')&&viewParents.has(tab))return tab
 // An entry can target one section of a model page, such as the benefit calculator.
 if(focus&&viewParents.has(tab+'/'+focus))return tab+'/'+focus
 if(tab==='visuals')return viewParents.has('visuals/'+focus)?'visuals/'+focus:'visuals/capabilities'
 if(tab==='technical'&&focus?.startsWith('data-'))return 'records'
 if(tab==='technical'&&focus)return 'components'
 return tab
}

function wireNavigation(){
 const bar=$('domainBar')
 if(!bar)return
 // Position the desktop Browse menu beside the rail without shifting its links.
 const positionBrowse=()=>{
  const button=bar.querySelector('[aria-controls="browseMenu"][aria-expanded=true]')
  const list=$('browseMenu')
  if(!button||!list||getComputedStyle(list).position!=='fixed')return
  const rail=button.closest('.modelRail').getBoundingClientRect()
  const top=Math.min(button.getBoundingClientRect().top,innerHeight-list.offsetHeight-12)
  list.style.setProperty('--fly-top',Math.max(12,top)+'px')
  list.style.setProperty('--fly-left',rail.right+8+'px')
 }
 const dismiss=(restore=false)=>{
  const button=bar.querySelector('[aria-expanded="true"]')
  if(!button)return
  button.setAttribute('aria-expanded','false')
  if(restore)button.focus({preventScroll:true})
 }
 bar.addEventListener('click',event=>{
  const button=event.target.closest('button')
  const expand=button?.getAttribute('aria-expanded')==='false'
  dismiss()
  if(expand){
   button.setAttribute('aria-expanded','true')
   positionBrowse()
  }
  const anchor=event.target.closest('a')
  if(!anchor||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return
  // Jump within a page, such as the calculator, without resetting what the reader entered.
  const [section,view]=anchor.dataset.destination.split('/')
  const target=view&&section!=='visuals'&&$(view)
  if(target&&viewParents.has(anchor.dataset.destination)&&$('view').contains(target)){
   event.preventDefault()
   const m=domains.find(x=>x.id===bar.dataset.domain)
   if(anchor.hash!==location.hash)history.pushState(history.state,'',anchor.hash)
   updateNavigation(m,section,view)
   target.tabIndex=-1
   target.focus({preventScroll:true})
   target.scrollIntoView({block:'start'})
   return
  }
  if(anchor.hash===location.hash){
   event.preventDefault()
   window.scrollTo(0,Math.min(window.scrollY,document.querySelector('header').offsetHeight))
   $('view').focus({preventScroll:true})
  }
 })
 document.addEventListener('keydown',event=>{
  if(event.key==='Escape'&&bar.querySelector('[aria-expanded="true"]')){
   event.preventDefault()
   dismiss(true)
  }
 },true)
 for(const type of ['click','focusin'])document.addEventListener(type,e=>{if(!bar.contains(e.target))dismiss()})
 window.addEventListener('resize',()=>dismiss())
 window.addEventListener('scroll',positionBrowse,{passive:true})
 bar.addEventListener('scroll',positionBrowse,{capture:true,passive:true})
}

function updateNavigation(m,tab,focus){
 const bar=$('domainBar')
 if(!bar)return
 const id=m?.id||''
 if(bar.dataset.domain!==id){
  bar.dataset.domain=id
  bar.hidden=!m
  bar.innerHTML=m?domainNavigation(m):''
  $('domainName').innerHTML=m?link(page(m),m.title):''
 }
 if(!m)return
 const here=currentDestination(m,tab,focus)
 const parent=viewParents.get(here)
 for(const a of bar.querySelectorAll('a')){
  if(a.dataset.destination===here)a.setAttribute('aria-current','page')
  else a.removeAttribute('aria-current')
  a.classList.toggle('parentModel',a.dataset.destination===parent)
 }
 const rail=bar.querySelector('.modelRail')
 const current=rail.querySelector('[aria-current="page"]')
 if(rail.clientHeight&&current?.offsetHeight){
  const bounds=rail.getBoundingClientRect(),active=current.getBoundingClientRect()
  if(active.top<bounds.top)rail.scrollTop+=active.top-bounds.top-6
  if(active.bottom>bounds.bottom)rail.scrollTop+=active.bottom-bounds.bottom+6
 }
}
