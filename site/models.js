const sections={
 business:['Business','See why the work exists: the outcomes the agency delivers, how to measure them, what it must be able to do and the problems in the way.','M3 7h18v13H3z M8 7V4h8v3 M3 12h18 M10 12v2h4v-2'],
 functional:['Functional','Follow the work step by step, meet the people who do it and read what the solution must do to help, with user stories, business rules and acceptance criteria.','M3 6l2 2 4-5M12 6h9M3 13l2 2 4-5m3 3h9M3 20l2 2 4-5m3 3h9'],
 technical:['Technical','Explore the logical architecture, the data model and how records move between systems, and the controls that keep the solution secure.','M9 3h6v5H9zM3 16h6v5H3zm12 0h6v5h-6zM12 8v4m-6 4v-4h12v4'],
 experience:['Experience','Find the screens each person uses for each task, and the component each screen belongs to.','M2 4h20v13H2zM12 17v4m-5 0h10']
}
const medal=k=>`<span class="medal ${k}"><svg width="24" height="24" aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${sections[k][2]}"/></svg></span>`
const examples=new Map()
const fmt=n=>n.toLocaleString('en-US',{maximumFractionDigits:2})
const bullets=(xs,tag='ul')=>`<${tag}>${xs.map(t=>`<li>${esc(t)}</li>`).join('')}</${tag}>`
const heading=t=>`<h2>${esc(t)}</h2>`
const row=(left,right)=>`<div class="tgrid"><div>${left}</div><div>${right}</div></div>`
const button=(url,label)=>`<a class="secondaryBtn" href="${url}">${esc(label)}</a>`
const group=(html)=>`<div class="splitlinks">${html}</div>`
const article=(id,body)=>`<article id="${id}" class="box">${body}</article>`
// Every record a page lists shows as the same card, so a reader can tell an item from the text around it.
// The header names the item's kind with its icon, the reference model's color runs down the left edge,
// and the title opens the record in the inspector. A card holds only a title and a description: everything else
// about the record is in the inspector. A number puts the card in a sequence, such as a process in the usual order of the work.
// Every record has a page of its own, which the inspector's Open full page link opens.
function itemCard(kind,{id,title,href,number,description,highlight,attrs=''}){
 const label=recordKinds.find(k=>k.kind===kind).label
 return `<article class="itemCard${highlight?' highlight':''}" data-kind="${kind}"${id?` id="${esc(id)}"`:''}${attrs}>`+
  `<header class="itemHead"><span class="kindTag" data-kind="${kind}">${esc(label)}</span></header>`+
  `<h3 class="itemTitle">${number?`<span class="itemNumber">${number}</span>`:''}${href?`<a class="kindless" href="${href}">${esc(title)}</a>`:esc(title)}</h3>${para(description)}</article>`
}
const itemGrid=cards=>`<div class="itemGrid">${cards}</div>`
// Tabs that show one view of a page at a time, such as a map and a list. Each tab is [key, label, html].
// Both panels are on the page, and the hidden one keeps its content, so switching tabs needs no redraw.
// Controls that change every panel, such as a filter, sit in the tab row after the tabs.
const viewTabs=(name,tabs,selected,tools='')=>`<div class="viewBar"><div class="viewTabs" role="tablist" aria-label="${esc(name)}">`+
 tabs.map(([key,label])=>`<button type="button" role="tab" id="tab-${key}" aria-controls="panel-${key}" aria-selected="${key===selected}" tabindex="${key===selected?0:-1}" data-view="${key}">${esc(label)}</button>`).join('')+`</div>${tools}</div>`+
 tabs.map(([key,label,html])=>`<div class="viewPanel" role="tabpanel" id="panel-${key}" aria-labelledby="tab-${key}"${key===selected?'':' hidden'}>${html}</div>`).join('')
// Selecting a tab, or moving to it with the arrow keys, shows its panel and tells the page which view is open.
function wireViewTabs(onChange){
 const tabs=[...(document.querySelectorAll?.('.viewTabs [role="tab"]')||[])]
 const show=tab=>{
  for(const t of tabs){
   const on=t===tab
   t.setAttribute('aria-selected',on);t.tabIndex=on?0:-1
   document.getElementById('panel-'+t.dataset.view).hidden=!on
  }
  onChange?.(tab.dataset.view)
 }
 tabs.forEach((t,i)=>{
  t.onclick=()=>show(t)
  t.onkeydown=e=>{
   const next={ArrowRight:i+1,ArrowLeft:i-1,Home:0,End:tabs.length-1}[e.key]
   if(next===undefined)return
   e.preventDefault()
   const target=tabs[(next+tabs.length)%tabs.length]
   target.focus();show(target)
  }
 })
}
// A share is stored as a fraction from 0 to 1 and entered as a percentage.
const isShare=input=>input.unit==='fraction from 0 to 1'
// What the reader has entered in each calculator stays until they reload the tab.
function exampleState(m,v,reset=false){
 const defaults=Object.fromEntries(v.inputs.map(i=>[i.key,isShare(i)?i.example*100:i.example]))
 if(reset)return defaults
 if(!examples.has(m.id+'/'+v.id))examples.set(m.id+'/'+v.id,defaults)
 return examples.get(m.id+'/'+v.id)
}
function reference(m,k,focus,peer){
 const r=m.referenceModels,root=page(m),url=(section,id)=>root+'/'+section+(id?'/'+id:'')
 const find=(items,id)=>items.find(x=>x.id===id)
 // The overview follows the first party to the work, such as the appellant, or the first persona if none takes part.
 const traveler=m.personas.find(p=>p.kind==='party')||m.personas[0]
 const keys=Object.keys(sections)

 if(!k||k==='models'){
  $('view').innerHTML=`<div class="heading ${slug(m)}">${badge(m)}<div><div class="kicker">${esc(m.topic)}</div><h1>${esc(m.title)}</h1></div></div><p class="lead">${esc(m.summary)}</p>
  <div class="modelgrid"><section class="models"><h2>Four reference models</h2>${keys.map(key=>`<a href="${url(key)}" class="entry">${medal(key)}<div><h3>${sections[key][0]} Reference Model</h3><p>${sections[key][1]}</p></div>${arrow}</a>`).join('')}${kindKey(['outcome','measure','capability','process','persona','requirement','component','record','screen'])}<p class="kindKeyMore"><a href="#about-library">What the icons mean</a></p></section><aside>
  <section class="feature"><div class="kicker">Follow a person</div><h2>${esc(traveler.title)}</h2>${para(traveler.responsibility)}<a class="primary" href="${url('personas',traveler.id)}">See their steps →</a></section>
  ${aside('Explore the domain',[['overview','The complete process'],['personas','People and responsibilities'],['capabilities','Business capabilities'],['outcomes','Outcomes and measures'],['sources','Further reading']].map(([key,label])=>[url(key),label]))}
  ${box('For Architect Studio',para('The domain download includes every model and the links between them.')+links('',[link(fileUrl(m),'View the JSON data ↗')]))}
  </aside></div>`
  document.title=m.title+' | Public Sector Blueprints'
  return
 }
 const index=keys.indexOf(k)
 // An address with an item opens the page that holds it, such as the benefit calculator.
 if(k==='business'&&focus==='calculator')return benefitCalculator(m)
 // A model's own page introduces it and lists its pages, one card each, so its items appear once: on those pages.
 const pages=(modelViews[k]||[]).filter(([path])=>hasView(m,path))
 let body='<h2>Pages in this model</h2>'+pages.map(([path,label,icon])=>pageCard(m,k,path,label,icon)).join('')
 modelPage(m,k,sections[k][0]+' Reference Model',sections[k][1],body+`<div class="next">${index?link(url(keys[index-1]),'← '+sections[keys[index-1]][0]):link(root,'← All models')}${index===keys.length-1?link(root,'All models →'):link(url(keys[index+1]),sections[keys[index+1]][0]+' →')}</div>`,null,
  'Each card opens one page of this model. The sidebar lists the same pages, so you can move between them from anywhere.',esc(m.title))
 if(focus&&$(focus)&&$('view').contains($(focus))){
  $(focus).classList.add('highlight')
  $(focus).tabIndex=-1;$(focus).focus({preventScroll:true})
  $(focus).scrollIntoView({block:$(focus).offsetHeight>innerHeight?'start':'center'})
 }
}

// One card for each page of a model, in the sidebar's order, with what the reader finds there.
function pageCard(m,k,path,label,icon){
 return `<article class="itemCard pageCard"><header class="itemHead"><span class="kindTag pageTag">${navIcon(icon)}Page</span></header>`+
  `<h3 class="itemTitle"><a class="kindless" data-page href="${page(m)}/${path}">${esc(label)}</a></h3>${para(pageSummaries[path])}</article>`
}

// The benefit calculator estimates the staff time the solution could recover in a year, with one calculator for
// each value model: time saved on a task, or rework avoided when less work has to be done again.
// Each takes its inputs in the reader's units, with shares as percentages.
const estimates={
 time_saved:{hours:s=>(s.baseline-s.future)*s.volume*s.adoption/100,show:s=>`(${fmt(s.baseline)} − ${fmt(s.future)}) × ${fmt(s.volume)} × ${fmt(s.adoption)}%`},
 rework_avoided:{hours:s=>s.volume*(s.baseline-s.future)/100*s.fix,show:s=>`${fmt(s.volume)} × (${fmt(s.baseline)}% − ${fmt(s.future)}%) × ${fmt(s.fix)}`}
}
function benefitCalculator(m){
 const root=page(m)
 const field=(i,value)=>`<label>${esc(i.label)}${isShare(i)?' (%)':''}<input name="${i.key}" type="number" required min="0" max="${isShare(i)?100:1000000}" step="${/ per year$/.test(i.unit)?1:'any'}" value="${value}"></label>`
 const calculator=v=>{
  const state=exampleState(m,v),measure=m.measures.find(x=>x.id===v.measure)
  return `<section class="box benefit" id="${esc(v.id)}"><h2>${esc(v.title)}</h2>${para(v.description)}`+
   `<p><strong>Moves</strong> ${link(root+'/kpis/'+measure.id,measure.measure)}</p>`+
   (v.agent?`<p><strong>Saved by</strong> ${link(root+'/technical/'+v.agent,m.referenceModels.technical.components.find(c=>c.id===v.agent).title)}</p>`:'')+
   box('Where the benefit comes from',para(v.lever)+para(v.method),'block')+
   `<div class="fields">${v.inputs.map(i=>field(i,state[i.key])).join('')}</div>`+
   `<div class="math" aria-live="polite" data-result></div>${group('<button type="button" class="secondaryBtn" data-reset>Reset example</button>')}</section>`
 }
 modelPage(m,'business','Benefit calculator','Each calculator estimates how many hours of staff time the solution could recover in a year. One counts the time saved on a task. Another counts the rework avoided when fewer cases have to be done again. The last ones count the time each AI agent saves.',
  '<div id="calculator">'+[...m.valueModels.filter(v=>!v.agent),...m.valueModels.filter(v=>v.agent)].map(calculator).join('')+'<p class="small">These are fictional examples. Changes stay in this tab until you reload it.</p></div>',null,
  'Change any number to see its estimate update. Time saved multiplies the hours saved per task by the yearly volume and the share of tasks using the new approach. Rework avoided multiplies the yearly volume by the drop in the share that has to be done again and the hours each one takes. An AI agent’s time saved counts the time people spend checking its suggestions. Recovered time only reduces spending if the agency also changes what it pays for.')
 if(document.querySelectorAll)for(const v of m.valueModels)wireEstimate(m,v)
}

// The architecture page draws the logical architecture and lists its integrations and data records.
// An address that names a component, an integration or a record opens here.
function wireEstimate(m,v){
 const section=$(v.id)
 if(!section)return
 const state=exampleState(m,v),inputs=[...section.querySelectorAll('.fields input')],result=section.querySelector('[data-result]'),estimate=estimates[v.operation]
 const recalc=()=>{
  let valid=true
  for(const el of inputs){
   if(!el.checkValidity())valid=false
   else state[el.name]=el.valueAsNumber
  }
  if(!valid){
   result.textContent='Enter a valid number in each field. Counts must be whole numbers, and percentages must be between 0 and 100.'
   return
  }
  const hours=estimate.hours(state)
  const total=fmt(Math.abs(hours))+(hours<0?' additional hours required per year':' hours recovered per year')
  result.innerHTML=`<output>${esc(total)}</output>${para(estimate.show(state)+' = '+fmt(hours)+' hours')}`
 }
 inputs.forEach(el=>el.addEventListener('input',recalc))
 section.querySelector('[data-reset]').onclick=()=>{const defaults=exampleState(m,v,true);for(const el of inputs)el.value=defaults[el.name];recalc()}
 recalc()
}

