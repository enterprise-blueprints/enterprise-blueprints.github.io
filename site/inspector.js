// Record links preserve their native destination for new tabs and explicit navigation.
const inspectorSlot='<aside id="inspector" aria-label="Details" tabindex="-1" hidden></aside>'
function inspectRecord(url,context={}){
 const [domain,tab,key,peer]=url.slice(1).split('/')
 const m=domains.find(x=>slug(x)===domain)
 // record is the kind of the item inspected, for the heading's icon.
 // full is the address of the item's own page. An outcome or measure reached under another page moves to its own.
 const home={outcome:'outcomes',measure:'kpis'}
 // The kind line starts with the kind's name, such as "Component · Records".
 const result=(kind,title,body,full)=>{
  const record=kindOf(url)?.kind||'',label=recordKinds.find(k=>k.kind===record)?.label
  return {kind:!label||kind.startsWith(label)?kind:label+' · '+kind,title,body,full:full||(m&&home[record]?page(m)+'/'+home[record]+'/'+key:url),domain:m?.title||'All domains',record}
 }
 const block=(title,body)=>body?`<section><h3>${esc(title)}</h3>${body}</section>`:''
 const list=(label,items)=>block(label,items.length?`<div class="inspectList">${items.join('')}</div>`:'')
 const note=(title,desc)=>`<div class="inspectNote"><strong>${esc(title)}</strong>${para(desc)}</div>`
 if(domain==='shared'){
  const pattern=patterns.find(p=>p.id===tab)
  // A pattern with a control, such as AI assistance, lists each domain's copy of it beside the requirement.
  if(pattern)return result('Shared pattern',pattern.title,para(pattern.description)+block('Shared business rule',para(pattern.requirement.rule))+
   (pattern.control?block('Shared security control',para(pattern.control.title+'. Each domain that adopts the pattern keeps this control, with its own threat and check.')):'')+
   (pattern.home?block('Home domain',para('The '+domains.find(x=>slug(x)===pattern.home).title+' domain does this work for the agency as a whole. The other domains below adopt the pattern for the part only they can do.')):'')+
   domains.map(x=>{const adopted=(x.referenceModels?.functional.requirements||[]).filter(q=>q.pattern===tab),control=adopted.length&&pattern.control&&x.referenceModels.technical.controls.find(c=>c.id===pattern.control.id)
    return list(x.title,[...adopted.map(q=>link(page(x)+'/functional/'+q.id,q.title)),...(control?[link(page(x)+'/security/'+control.id,control.title)]:[])])}).join(''))
  const shared=sharedRecords.find(x=>x.id===tab)
  if(shared)return result('Shared record',shared.title,para(shared.description)+block('Fields every domain keeps',`<div class="inspectFields">${[shared.key,...shared.fields].map(f=>`<code>${esc(f)}</code>`).join(' ')}</div>`)+
   domains.map(x=>{const e=x.referenceModels?.technical.entities.find(y=>y.key===shared.key);return e?list(x.title,[link(page(x)+'/technical/data-'+e.key,e.title)]):''}).join(''))
  const cap=capList.find(c=>c.id===tab)
  if(cap)return result('Shared capability',cap.title,para(cap.description)+domains.map(x=>list(x.title,x.processes.filter(p=>p.capabilities.includes(tab)).map(p=>link(page(x)+'/processes/'+p.id,p.title)))).join(''))
 }
 if(!m||!key)return
 const root=page(m)+'/',r=m.referenceModels,t=r?.technical,b=r?.business
 const find=(xs,id=key)=>xs?.find?.(x=>x.id===id)
 const go=(tab,id,title)=>link(root+tab+'/'+id,title)
 const ref=(tab,id)=>go(tab,id,find(m[tab],id).title)
 const req=id=>find(r.functional.requirements,id)
 const reqLink=id=>go('functional',id,req(id).title)
 const component=id=>go('technical',id,find(t.components,id).title)
 const entity=id=>t.entities.find(e=>e.key===id)
 const record=id=>go('technical','data-'+id,entity(id).title)
 const measureLink=id=>go('kpis',id,find(m.measures,id).measure)
 // The requirements that name this item, such as the ones a step or a capability supports.
 const needs=field=>list('Requirements',(r?.functional.requirements||[]).filter(q=>q[field]===key).map(q=>reqLink(q.id)))
 const processes=()=>list('Processes',m.processes.filter(p=>p[tab].includes(key)).map(p=>ref('processes',p.id)))
 // An AI agent's details say who checks it and what it never does, then what an implementor needs to build it: the
 // tools it uses, each through a component, the skills it follows and the knowledge it consults.
 const jobs={intake:'An intake agent',research:'A research agent',drafting:'A drafting agent',review:'A review agent',monitoring:'A monitoring agent',guide:'A public guide'}
 const entries=(items,more=()=>'')=>`<ul class="agentList">${items.map(x=>`<li><strong>${esc(x.title)}</strong>${esc(x.description)}${more(x)}</li>`).join('')}</ul>`
 // OMB's memo M-25-21 presumes some uses of AI are high-impact. Its section 6 names each category by a letter.
 const impactUses={benefits:['adjudicating requests for federal benefits and services','m'],employment:['deciding the terms of federal employment, such as hiring, pay and discipline','n'],'law-enforcement':['law enforcement, such as identifying criminal suspects','j']}
 const highImpact=x=>{const s=find(m.sources,x.source)
  return block('High-impact AI',para('OMB’s memo M-25-21 presumes that AI used for '+impactUses[x.category][0]+' is high-impact (section 6, category '+impactUses[x.category][1]+'). '+x.reason)+
   para('Before using it, an agency applies the memo’s minimum practices: testing before use, an impact assessment, ongoing monitoring, trained reviewers, human oversight, a way for people to seek a remedy, and feedback from users and the public. An agency that finds the agent’s output isn’t a principal basis for the decision documents why for its Chief AI Officer.')+
   '<p>'+link(esc(s.url),s.title+' ↗')+'</p>')}
 // The people an agent works with do the steps its own requirements help with. The AI assistance requirement, which
 // every agent carries, sits on one checker's step, so it names no one.
 const agentDetails=c=>{
  const checker=find(m.personas,c.checkedBy),people=[...new Set(c.requirements.filter(id=>!patterns.find(p=>p.id===req(id).pattern)?.everyAgent).map(id=>stepsOf(m).find(s=>s.id===req(id).step)?.persona).filter(Boolean))]
  return block('Who checks it',para(jobs[c.job]+'. Everything it suggests stays a suggestion until the '+checker.title.replace(/^[A-Z](?=[a-z])/,x=>x.toLowerCase())+' accepts, changes or rejects it.'))+
   list('Works with',people.map(id=>ref('personas',id)))+
   block('What it never does',`<ul>${c.limits.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`)+
   (c.highImpact?highImpact(c.highImpact):'')+
   list('Benefit calculation',m.valueModels.filter(v=>v.agent===c.id).map(v=>link(root+'business/calculator',v.title)))+
   block('Tools',entries(c.tools,x=>' '+component(x.component)))+
   block('Skills',entries(c.skills))+
   block('Knowledge',entries(c.knowledge,x=>x.source?' '+link(esc(find(m.sources,x.source).url),find(m.sources,x.source).title+' ↗'):''))
 }
 const componentLinks=c=>(c.kind==='agent'?agentDetails(c):c.kind?block('Who runs it',para(systemKinds[c.kind]+', run by '+c.owner.replace(/^The /,'the ')+'.')):'')+list('Capabilities',c.capabilities.map(id=>ref('capabilities',id)))+list('Requirements',c.requirements.map(reqLink))+list('Records',c.entities.map(record))
 // An item's sources back what it says. A learning source helps a reader go further, such as a free course, guide or
 // dataset, so it shows under Learn more with what it offers.
 const sources=ids=>{
  const all=(ids||[]).map(id=>find(m.sources,id)),out=s=>link(esc(s.url),s.title+' ↗'),learn=all.filter(s=>s.kind==='learning')
  return list('Sources',all.filter(s=>s.kind!=='learning').map(out))+block('Learn more',learn.length?`<ul class="agentList">${learn.map(s=>`<li><strong>${out(s)}</strong>${esc(s.description)}</li>`).join('')}</ul>`:'')
 }
 const item=find(m[tab],key)
 // A capability says when it applies and cites the rule behind it. It serves an outcome when one of its requirements
 // moves a measure of that outcome.
 const served=()=>[...new Set((r?.functional.requirements||[]).filter(q=>q.capability===key).map(q=>find(m.measures,q.measure)?.outcome).filter(Boolean))]
 if(tab==='capabilities'&&item)return result('Capability',item.title,para(item.description)+(item.scope?note('When it applies',item.scope):'')+sources(item.sources)+
  list('Outcomes it serves',m.outcomes.filter(o=>served().includes(o.id)).map(o=>ref('outcomes',o.id)))+processes()+needs('capability')+
  list('Architecture components',(t?.components||[]).filter(c=>c.capabilities.includes(key)).map(c=>component(c.id)))+
  list('Across the library',[link('#shared/'+key,'Compare this capability across domains')]))
 if(tab==='personas'&&item)return result('Persona',item.title,para(item.responsibility)+note('What this person needs',item.need)+(item.goals?block('Goals',`<ul>${item.goals.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`)+block('Pain points',`<ul>${item.painPoints.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`):'')+processes()+
  list('Steps',stepsOf(m).filter(s=>s.persona===key).map(s=>go('processes',s.id,s.title)))+needs('persona'))
 if(tab==='processes'&&item){
  const at=m.processes.indexOf(item)+1
  return result('Process '+at+' of '+m.processes.length+(item.optional?' · Optional':item.ongoing?' · Ongoing':''),item.title,para(item.description)+(item.example?block('Example',para(item.example)):'')+
   list('Steps',(item.steps||[]).map(s=>go('processes',s.id,s.title)))+
   list('People',item.personas.map(id=>ref('personas',id)))+list('Capabilities',item.capabilities.map(id=>ref('capabilities',id)))+needs('process'))
 }
 // A step can lead into another domain's step, where its work continues. That step lists where work arrives from.
 const leads=step=>{
  const to=(step.leadsTo||[]).map(l=>{const x=domains.find(y=>slug(y)===l.domain),s=x&&stepsOf(x).find(y=>y.id===l.step);return s&&link(page(x)+'/processes/'+s.id,x.title+': '+s.title)}).filter(Boolean)
  const from=domains.filter(x=>x!==m).flatMap(x=>stepsOf(x).filter(s=>(s.leadsTo||[]).some(l=>l.domain===slug(m)&&l.step===step.id)).map(s=>link(page(x)+'/processes/'+s.id,x.title+': '+s.title)))
  return list('Continues in',to)+list('Arrives from',from)
 }
 // A process step is one persona's part in a process, with its tasks and the requirements that help with it.
 const step=tab==='processes'&&stepsOf(m).find(s=>s.id===key)
 if(step){
  const process=find(m.processes,step.process),at=process.steps.findIndex(s=>s.id===key)
  return result('Process step',step.title,note('Step '+(at+1)+' of '+process.steps.length+' · '+find(m.personas,step.persona).title,step.handoff)+
   (step.tasks?block('Tasks',`<ol>${step.tasks.map(x=>`<li>${esc(x)}</li>`).join('')}</ol>`):'')+
   list('Part of',[ref('processes',process.id)])+list('Done by',[ref('personas',step.persona)])+leads(step)+needs('step'))
 }
 // An outcome is a result the agency exists to deliver. Its measures show progress toward it.
 const outcome=find(m.outcomes)
 if(['outcomes','kpis'].includes(tab)&&outcome){
  const measures=kind=>m.measures.filter(x=>x.outcome===key&&x.kind===kind).map(x=>measureLink(x.id))
  // The capabilities that serve it are those whose requirements move one of its measures.
  const caps=new Set((r?.functional.requirements||[]).filter(q=>find(m.measures,q.measure)?.outcome===key).map(q=>q.capability))
  return result('Outcome',outcome.title,para(outcome.description)+sources(outcome.sources)+list('Result measures',measures('result'))+list('Driver measures',measures('driver'))+
   list('Capabilities that serve it',m.capabilities.filter(c=>caps.has(c.id)).map(c=>ref('capabilities',c.id))))
 }
 const measure=find(m.measures)
 if(['outcomes','kpis'].includes(tab)&&measure)return result('Measure',measure.measure,note(measure.kind==='result'?'Result measure':'Driver measure',measure.title)+para(measure.method)+(measure.reported?note('Where it’s reported',measure.reported):'')+(measure.formula?block('KPI',para(measure.formula)+para(`${measure.unit} · ${measure.direction==='lower'?'lower':'higher'} is better · ${measure.frequency}`))+list('Data records',measure.records.map(k=>go('technical','data-'+k,t.entities.find(e=>e.key===k).title))):'')+sources(measure.sources)+
  list('Shows progress toward',[ref('outcomes',measure.outcome)])+list('Process and owner',[ref('processes',measure.process),ref('personas',measure.owner)])+needs('measure')+
  list('Benefit calculation',r?m.valueModels.filter(v=>v.measure===key).map(v=>link(root+'business/calculator',v.title)):[]))
 if(!r)return
 if(tab==='screens'){
  const s=find(r.experience.screens)
  if(s)return result('Screen · '+screenTypes[s.type],s.title,para(s.purpose)+list('Belongs to',[component(s.component)])+list('People',s.personas.map(id=>ref('personas',id)))+(s.requirements.length?list('Requirements',s.requirements.map(reqLink)):''))
 }
 if(tab==='security'){
  const c=find(r.technical.controls)
  if(c)return result('Security control',c.title,para(c.description)+note('Protects against',c.threat)+note('How to test it',c.check)+list('Applies to',c.components.map(id=>go('technical',id,find(r.technical.components,id).title))))
 }
 // An implementation lists the product for each component, layer by layer, with how to build it.
 if(tab==='implementations'){
  const x=find(t.implementations)
  // A component opened from an implementation's page, at implementations/<impl>/<component>, shows how this design
  // builds it in place of the comparison across designs. Its full page is the component's own, which compares them.
  const b=peer&&x?.bindings.find(b=>b.component===peer)
  if(b){
   const c=find(t.components,peer),s=find(m.sources,b.source)
   return result(x.vendor+' implementation',c.title,para(c.description)+
    block('In this implementation',`<div class="inspectNote"><strong>${esc(b.product)}</strong>${para(b.implementation)}</div>`)+list('Product documentation',s?[link(esc(s.url),s.title+' ↗')]:[])+
    componentLinks(c)+list('The whole implementation',[go('implementations',x.id,x.title)]),root+'technical/'+peer)
  }
  if(x&&!peer){
   const layer=l=>block(l.title,x.bindings.filter(b=>find(t.components,b.component).layer===l.id).map(b=>`<div class="inspectNote"><strong>${go('implementations',x.id+'/'+b.component,find(t.components,b.component).title)} · ${esc(b.product)}</strong>${para(b.implementation)}</div>`).join(''))
   return result(x.vendor,x.title,para(x.description)+note('What the agency would weigh',x.consideration)+t.layers.map(layer).join('')+sources([...new Set(x.bindings.map(b=>b.source).filter(Boolean))]))
  }
 }
 if(tab==='technical'){
  const x=find(r.technical.integrations)
  if(x)return result('Integration',integrationTitle(r.technical,x),para(x.exchange)+
   list('Components',[x.fromComponent,x.toComponent].map(id=>go('technical',id,find(r.technical.components,id).title))))
 }
 if(tab==='challenges'){
  const c=find(b.challenges)
  if(c)return result('Challenge',c.title,para(c.description)+block('Why it happens',`<ul>${c.causes.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`)+list('How the solution responds',c.requirements.map(reqLink)))
 }
 if(tab==='domain'){
  const term=find(b.domain?.glossary)
  if(term)return result('Glossary term',term.term,para(term.definition)+list('Recorded in',term.record?[go('technical','data-'+term.record,t.entities.find(e=>e.key===term.record).title)]:[])+list('Domain overview',[link(root+'domain',m.title)]))
 }
 if(tab==='functional'){
  const lives=r.functional.lifecycles||[]
  const life=find(lives),state=lives.flatMap(l=>l.states.map(x=>({...x,life:l}))).find(x=>x.id===key),move=lives.flatMap(l=>l.transitions.map(x=>({...x,life:l}))).find(x=>x.id===key)
  const diagram=l=>link(root+'technical/data-'+l.entity,l.title+' lifecycle').replace('class="','class="kindless ')
  const name=(l,id)=>l.states.find(x=>x.id===id).title
  if(life)return result('Lifecycle',life.title,para(life.description)+list('States',life.states.map(x=>go('functional',x.id,x.title)))+list('Transitions',life.transitions.map(x=>go('functional',x.id,x.label+' · '+name(life,x.from)+' → '+name(life,x.to))))+list('Record',[record(life.entity)])+list('Diagram',[diagram(life)]))
  if(state){
   const l=state.life
   return result('Lifecycle state · '+l.title+(state.id===l.initial?' · Start':state.final?' · Final':''),state.title,para(state.description)+
    list('Ways out',l.transitions.filter(t=>t.from===key).map(t=>go('functional',t.id,t.label+' → '+name(l,t.to))))+
    list('Ways in',l.transitions.filter(t=>t.to===key).map(t=>go('functional',t.id,name(l,t.from)+' → '+t.label)))+list('Diagram',[diagram(l)]))
  }
  if(move){
   const l=move.life
   return result('Lifecycle transition · '+name(l,move.from)+' → '+name(l,move.to),move.label,para(move.event)+note('Allowed when',move.condition)+block('Result',para(move.result))+
    list('Actor',[ref('personas',move.actor)])+(move.requirement?list('Tested by',[reqLink(move.requirement)]):'')+list('States',[go('functional',move.from,name(l,move.from)),go('functional',move.to,name(l,move.to))])+list('Diagram',[diagram(l)]))
  }
 }
 // A pattern's home domain does the work for the agency as a whole, so another domain's copy links to it.
 const homeOf=q=>{const p=patterns.find(x=>x.id===q.pattern),home=p?.home&&p.home!==slug(m)&&domains.find(x=>slug(x)===p.home);return home?[link(page(home)+'/functional/'+q.id,home.title+': '+q.title)]:[]}
 if(tab==='functional'&&req(key)){
  const q=req(key),challenge=b.challenges.find(c=>c.requirements.includes(key))
  return result('Requirement',q.title,para(q.statement)+note('Why it’s needed',q.problem)+note('User story',q.story)+block('Business rule',para(q.rule))+sources(q.sources)+block('Acceptance criteria',bullets(q.acceptance))+
   list('Related work',[go('processes',q.step,stepsOf(m).find(s=>s.id===q.step).title),ref('personas',q.persona),ref('processes',q.process),ref('capabilities',q.capability),measureLink(q.measure),...(challenge?[go('challenges',challenge.id,challenge.title)]:[])])+
   list('Architecture components',t.components.filter(c=>c.requirements.includes(key)).map(c=>component(c.id)))+list('Records',(q.entities||[]).map(record))+
   (q.pattern?list('Across the library',[...homeOf(q),`<a class="kindless" href="#shared/${q.pattern}">${esc('Compare '+patterns.find(p=>p.id===q.pattern).title.toLowerCase()+' across domains')}</a>`]):''))
 }
 if(tab==='technical'){
  const c=find(t.components)
  if(c){
   // An experience component holds screens: their people are its people, and it opens on the first. Its own page
   // draws the screens, so the list of them is only in the preview.
   const screens=(r.experience.screens||[]).filter(s=>s.component===key)
   return result(find(t.layers,c.layer).title,c.title,para(c.description)+
    list('People',[...new Set(screens.flatMap(s=>s.personas))].map(id=>ref('personas',id)))+
    (context.kind==='item'?'':list('Screens',screens.map((s,i)=>go('screens',s.id,s.title+(i?'':' · opens here')))))+componentLinks(c)+
    // How each vendor design builds this component, so a reader can compare them side by side. Each link opens
    // this component as that design builds it.
    block('How each implementation builds it',(t.implementations||[]).map(x=>{const b=x.bindings.find(b=>b.component===key)
     return `<div class="inspectNote"><strong>${go('implementations',x.id+'/'+key,x.title)} · ${esc(b.product)}</strong>${para(b.implementation)}</div>`}).join('')),root+'technical/'+key)
  }
 }
 if(tab==='technical'&&key.startsWith('data-')){
  const id=key.slice(5),e=entity(id)
  if(!e)return
  const related=t.relationships.filter(x=>x.parent===id||x.child===id)
  const fieldList=[e.key,...e.fields].map(f=>`<code>${esc(f)}</code>`).join(' ')
  // A record's full page draws its relationships as a diagram, so only the preview lists them.
  return result('Data record',e.title,para(e.relationship)+block('Key and fields',`<div class="inspectFields">${fieldList}</div>`)+
   (context.kind==='item'?'':list('Relationships',related.map(x=>{
    const other=x.parent===id?x.child:x.parent
    const label=entity(other).title+' · '+x.field
    return other===id?`<span>${esc(label)}</span>`:go('technical','data-'+other,label)
   })))+list('Architecture components',t.components.filter(c=>c.entities.includes(id)).map(c=>component(c.id)))+
   list('Related checks',r.functional.requirements.filter(q=>q.entities?.includes(id)).map(q=>reqLink(q.id)))+
   list('Across the library',sharedRecords.filter(x=>x.key===id).map(x=>`<a class="kindless" href="#shared/${x.id}">${esc('Compare the '+x.title+' record across domains')}</a>`)),root+'technical/data-'+id)
 }

}

// The page that lists each kind of item, so the map below can open it.
const kindPages={persona:'personas',process:'processes',step:'processes',capability:'visuals/capabilities',challenge:'challenges',term:'domain',
 outcome:'outcomes',measure:'kpis',requirement:'requirements',lifecycle:'records',state:'records',transition:'records',
 component:'components',record:'records',integration:'components',control:'security',implementation:'implementations',screen:'screens'}
// How a page's kind of item connects to the others: the kind at the top, and a branch to a box for each kind it
// links to, holding the links as sentences. Each box opens the page that lists that kind.
function kindMap(m,kind){
 const self=recordKinds.find(k=>k.kind===kind),links=kindLinks(kind)
 const others=recordKinds.filter(k=>k.kind!==kind&&links.some(x=>x.other===k.kind))
 if(!others.length)return ''
 const node=k=>`<li><a class="kindMapNode" data-kind="${k.kind}" data-page href="${page(m)+'/'+kindPages[k.kind]}"><span class="kindTag" data-kind="${k.kind}">${esc(k.label)}</span>`+
  `<span class="kindMapModel">${modelNames[k.model]}</span>${links.filter(x=>x.other===k.kind).map(x=>`<span class="kindMapLink">${esc(x.sentence)}</span>`).join('')}</a></li>`
 return `<h3>How ${esc(self.noun.replace(/^an? /,'each '))} connects</h3>${para(`The model links ${self.noun.replace(/^an? /,'each ')} to ${others.length===1?'one other kind':others.length+' other kinds'} of item. Select a box to open the page that lists them.`)}`+
  `<div class="kindMap"><div class="kindMapNode root" data-kind="${kind}"><span class="kindTag" data-kind="${kind}">${esc(self.label)}</span><span class="kindMapModel">${modelNames[self.model]}</span></div><ul>${others.map(node).join('')}</ul></div>`
}

function inspectorHome(ctx){
 const {m,kind,path,entity,process}=ctx
 const entries=(title,items)=>`<h3>${title}</h3><div class="inspectList">${items.join('')}</div>`
 const ref=(group,id,title)=>link(page(m)+'/'+group+'/'+id,title)
 const index=(xs,tab)=>xs.map(x=>ref(tab,x.id,x.title))
 const b=m.referenceModels.business
 // A page that explains how to use it starts there, until an item is selected.
 if(ctx.help&&kind!=='page')return inspectorHome({...ctx,kind:'page'})
 switch(kind){
  // A page of cards, and the capability map, start with a prompt: the page itself lists what the inspector would.
  case 'page':case 'capabilities':case 'datamodel':case 'relationships':return `<h2>Using this page</h2>${para(ctx.help||'Select an item on this page to see its details here, with links to the items it connects to.')}`+(ctx.more||'')+(ctx.itemKind?kindMap(m,ctx.itemKind):'')
  // A process page's inspector starts on the process itself. Selecting a step shows that step.
  case 'swimlanes':{const d=inspectRecord(page(m)+'/processes/'+path.id,ctx);return `<div class="kicker kindTag" data-kind="process">${esc(d.kind)}</div><h2>About this process</h2>`+d.body}
  // An outcome's page starts on the outcome itself. Selecting a measure or a requirement shows that item.
  // A screen's mockup fills its page, so Details starts on the screen itself: its purpose, component, people and
  // requirements. Selecting a part's marker or a link shows that item.
  case 'screen':{const d=inspectRecord(page(m)+'/screens/'+ctx.key,{kind:'item'});return `<div class="kicker kindTag" data-kind="screen">${esc(d.kind)}</div><h2>About this screen</h2>`+d.body}
  case 'drivers':{const d=inspectRecord(page(m)+'/outcomes/'+ctx.tree.id,ctx);return `<div class="kicker kindTag" data-kind="outcome">${esc(d.kind)}</div><h2>About this outcome</h2>`+d.body}
 }
}

function createInspector(){
 const view=$('view')
 let panel,ctx,source,stack=[]
 const icon='<svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="1.5" y="3" width="17" height="14" rx="2"/><path d="M12 3v14"/></svg>'
 // On a wide screen Details can shrink to a strip at the window's edge, and the choice holds from page to page.
 // Selecting an item brings it back, so a selection always shows.
 const hide='<svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M6 5l5 5-5 5M11 5l5 5-5 5"/></svg>'
 const titleBar=(active)=>`<button type="button" class="inspectExpand" data-expand aria-label="Show details" title="Show details">${icon}<span>Details</span></button><div class="inspectBar">${stack.length>1?'<button data-back>← Back</button>':icon+' Details'}<span class="barSpace"></span><button type="button" data-collapse aria-label="Hide details" title="Hide details">${hide}</button>${active?'<button type="button" data-close aria-label="Close details" title="Close details (Esc)">×</button>':''}</div>`
 const root=globalThis.document?.documentElement
 const collapse=(on,focus=true)=>{
  root?.classList?.toggle('detailsCollapsed',on)
  try{globalThis.localStorage?.setItem('detailsCollapsed',on?'1':'')}catch{}
  size()
  if(focus)panel?.querySelector?.(on?'[data-expand]':'[data-collapse]')?.focus({preventScroll:true})
 }
 try{if(globalThis.localStorage?.getItem('detailsCollapsed'))root?.classList?.add('detailsCollapsed')}catch{}
 const mark=(el,active)=>{
  if(!el)return
  el.classList.toggle('inspected',active)
  if(el.hasAttribute('data-node'))el.setAttribute('aria-pressed',String(active))
 }
 function close(restore=true){
  const origin=source
  mark(origin,false)
  source=null
  stack=[]
  if(!panel)return
  panel.classList.remove('reading')
  if(ctx)panel.hidden=false
  if(ctx)panel.innerHTML=titleBar(false)+`<div class="inspectBody">${inspectorHome(ctx)}</div>`
  else panel.hidden=true
  if(restore&&origin?.isConnected)origin.focus({preventScroll:true})
  else if(restore&&ctx)panel.focus({preventScroll:true})
 }
 function size(){
  if(!panel?.isConnected||panel.hidden)return
  if(getComputedStyle(panel).position!=='sticky'){
   if(stack.length)panel.style.setProperty('--panel-start',($('domainBar').getBoundingClientRect().bottom+14)+'px')
   return
  }
  const top=Math.max(0,panel.getBoundingClientRect().top)
  panel.style.setProperty('--available',Math.max(260,innerHeight-top-16)+'px')
 }
 function mount(context){
  mark(source,false)
  source=null
  stack=[]
  ctx=context
  panel=$('inspector')
  if(!panel)return
  close(false)
  size()
 }
 function render(back=false){
  const {data,offset,previous}=stack.at(-1)
  panel.hidden=false
  panel.classList.add('reading')
  panel.innerHTML=titleBar(true)+`<div class="inspectBody"><div class="kicker kindTag" data-kind="${data.record||''}">${esc(data.kind)}</div><h2 tabindex="-1">${esc(data.title)}</h2>${data.body}</div>
   <div class="inspectFoot"><small>${esc(data.domain)}</small><a data-full href="${esc(data.full)}">Open full page →</a></div>`
  size()
  const body=panel.querySelector('.inspectBody')
  body.scrollTop=offset
  const focus=back&&previous!=null?body.querySelectorAll('a')[previous]:body.querySelector('h2')
  focus?.focus({preventScroll:true})

 }
 function open(el,url){
  if(!panel||!el)return false
  const nested=stack.length&&panel.contains(el)
  const data=inspectRecord(url,ctx)
  if(!data)return false
  if(nested){
   const body=panel.querySelector('.inspectBody')
   stack.at(-1).offset=body.scrollTop
   stack.at(-1).previous=[...body.querySelectorAll('a')].indexOf(el)
  }else{
   mark(source,false)
   stack=[]
   source=panel.contains(el)?[...view.querySelectorAll('a')].find(a=>!panel.contains(a)&&a.getAttribute('href')===url)||panel:el
   mark(source,true)
  }
  stack.push({data,offset:0})
  if(root?.classList?.contains('detailsCollapsed'))collapse(false,false)
  render()
  return true
 }
 if(view?.addEventListener){
  document.addEventListener('click',e=>{
   if(!e.target.isConnected||e.defaultPrevented||e.button!==0||e.ctrlKey||e.metaKey||e.altKey||e.shiftKey||!panel)return
   const el=e.target.closest('a,button')
   if(el?.hasAttribute('data-back')){stack.pop();render(true);return}
   if(el?.hasAttribute('data-close')){close();return}
   if(el?.hasAttribute('data-collapse')){collapse(true);return}
   if(el?.hasAttribute('data-expand')){collapse(false);return}
   if(el?.hasAttribute('data-full')&&el.getAttribute('href')===location.hash){
    e.preventDefault()
    route()
    return
   }
   if(el?.matches('a[href^="#"]')&&!el.hasAttribute('data-full')&&!el.hasAttribute('data-page')&&!el.closest('#domainBar,.crumb,.tabs,.next,.pairLinks')){
    if(open(el,el.getAttribute('href'))){e.preventDefault();return}
   }
   if(stack.length&&!panel.contains(e.target)&&!el?.closest('#architectureView')&&getComputedStyle(panel).position==='fixed')close(false)
  })
  document.addEventListener('keydown',e=>{
   if(!e.defaultPrevented&&e.key==='Escape'&&stack.length){e.preventDefault();close()}
  })
  window.addEventListener('scroll',size,{passive:true})
  window.addEventListener('resize',size)
 }
 return {mount,open,close}
}
const inspector=createInspector()
