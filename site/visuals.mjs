// Every domain sorts its outcomes into the same three categories, so outcomes can be compared across agencies.
export const outcomeCategories=[
 {id:'service',title:'Service',description:'People can use the service easily and get a timely answer.'},
 {id:'quality',title:'Quality',description:'The agency reaches the right result and explains it.'},
 {id:'stewardship',title:'Stewardship',description:'The agency uses public resources as intended and can show what they achieved.'}
]
// Personas are grouped by their relationship to the agency.
export const personaKinds={party:'Parties to the work',staff:'Staff',partner:'Partners',public:'The public'}
// Security controls are grouped by what they protect against.
export const controlFamilies=[['access','Access control'],['audit','Audit and traceability'],['integrity','Integrity'],['protection','Data protection'],['privacy','Privacy'],['recovery','Recovery']]
// An integration is named by the two components it connects.
export const integrationTitle=(t,x)=>t.components.find(c=>c.id===x.fromComponent).title+' → '+t.components.find(c=>c.id===x.toComponent).title
// The components a process relies on: those that support a capability it uses or carry out one of its requirements,
// and the systems those components connect to.
export function componentsOf(m,process){
 if(!process)return null
 const steps=new Set((process.steps||[]).map(s=>s.id))
 const reqs=new Set(m.referenceModels.functional.requirements.filter(q=>steps.has(q.step)).map(q=>q.id))
 const t=m.referenceModels.technical,used=t.components.filter(c=>c.capabilities.some(id=>process.capabilities.includes(id))||c.requirements.some(id=>reqs.has(id))).map(c=>c.id)
 // A system component carries no requirements, so it counts when it connects to a component the process uses.
 const linked=t.components.filter(c=>c.kind&&t.integrations.some(x=>(x.fromComponent===c.id&&used.includes(x.toComponent))||(x.toComponent===c.id&&used.includes(x.fromComponent)))).map(c=>c.id)
 return [...used,...linked]
}
// A process breaks into steps. These give each step its process, and let a requirement read the process and persona of its step.
export function stepsOf(m){return m.processes.flatMap(p=>(p.steps||[]).map(s=>({...s,process:p.id})))}
export function prepareModel(m){
 // A process with steps takes its people from them, in the order they first act.
 for(const p of m.processes)if(p.steps)p.personas=[...new Set(p.steps.map(s=>s.persona))]
 const steps=stepsOf(m)
 for(const q of m.referenceModels?.functional.requirements||[]){
  const step=steps.find(s=>s.id===q.step)
  // Not enumerable, so the published data stays as written.
  for(const [k,v] of [['process',step.process],['persona',step.persona]])Object.defineProperty(q,k,{value:v,configurable:true})
 }
 return m
}
// The browser and the static diagram build share the same layout and data.
export const screenTypes={queue:'Queue',list:'List',detail:'Detail',form:'Form',reader:'Reader',review:'Review',dashboard:'Dashboard',search:'Search',calendar:'Calendar'}
export function diagramContext(m,kind,focus,state){
 const {business,technical,functional,experience}=m.referenceModels
 // The swimlane draws the steps of one process, the first unless another is chosen.
 const laneProcess=m.processes.find(p=>p.id===focus)||m.processes[0]
 const path={id:laneProcess.id,title:laneProcess.title,steps:stepsOf(m).filter(s=>s.process===laneProcess.id)}
 const lifecycles=functional.lifecycles||[]
 const life=lifecycles.find(x=>x.id===focus)||lifecycles[0]
 // A driver tree is an outcome with its measures, result measures first, and what moves each one:
 // the requirements that name it.
 const outcome=m.outcomes.find(o=>o.id===focus)||m.outcomes[0]
 const measures=m.measures.filter(x=>x.outcome===outcome.id).sort((a,b)=>(a.kind==='result'?0:1)-(b.kind==='result'?0:1)).map(x=>({...x,
  requirements:functional.requirements.filter(q=>q.measure===x.id)}))
 const tree={...outcome,measures}
 const movers=measures.reduce((n,x)=>n+x.requirements.length,0)
 const process=m.processes.find(p=>p.id===focus),persona=m.personas.find(p=>p.id===focus)
 // A group map draws groups of tiles, and fills the tiles that a chosen process uses: capabilities in their
 // groups, outcomes in their categories, measures under their outcomes, requirements under the challenge they
 // answer and personas by their relationship to the agency. The processes map draws each process with its steps,
 // and fills the steps that a chosen persona does, and the requirements map each process with the requirements for its
 // steps, filling those that help a chosen persona.
 const find=(xs,id)=>xs.find(x=>x.id===id),processOf=step=>stepsOf(m).find(s=>s.id===step)?.process
 const order={result:0,driver:1}
 const groupsOf={
  capabilities:()=>business.capabilityGroups.map(g=>({title:g.title,noun:'capabilities',active:'Used in this process',
   tiles:g.capabilities.map(id=>({url:'capabilities/'+id,title:find(m.capabilities,id).title,active:!!process?.capabilities.includes(id)}))})),
  outcomes:()=>outcomeCategories.map(c=>({title:c.title,noun:'outcomes',active:'Measured in this process',
   tiles:m.outcomes.filter(o=>o.category===c.id).map(o=>({url:'outcomes/'+o.id,title:o.title,active:!!process&&m.measures.some(x=>x.outcome===o.id&&x.process===process.id)}))})).filter(g=>g.tiles.length),
  kpis:()=>m.outcomes.map(o=>({title:o.title,noun:'measures',active:'Measured in this process',
   tiles:m.measures.filter(x=>x.outcome===o.id).sort((a,b)=>order[a.kind]-order[b.kind]).map(x=>({url:'kpis/'+x.id,title:x.measure,tag:x.kind==='result'?'Result':'',active:x.process===process?.id}))})),
  challenges:()=>business.challenges.map(c=>({title:c.title,noun:'requirements',active:'Helps with a step in this process',
   tiles:c.requirements.map(id=>{const q=find(functional.requirements,id);return {url:'functional/'+id,title:q.title,active:!!process&&processOf(q.step)===process.id}})})),
  processes:()=>m.processes.map(p=>({title:p.title,noun:'steps',active:'Done by this persona',
   tiles:p.steps.map(s=>({url:'processes/'+s.id,title:s.title,tag:find(m.personas,s.persona).title,active:s.persona===persona?.id}))})),
  requirements:()=>m.processes.map(p=>({title:p.title,noun:'requirements',active:'Helps this persona',
   tiles:functional.requirements.map(q=>({q,step:p.steps.find(s=>s.id===q.step)})).filter(x=>x.step)
    .map(({q,step})=>({url:'functional/'+q.id,title:q.title,tag:find(m.personas,step.persona).title,active:step.persona===persona?.id}))})).filter(g=>g.tiles.length),
  security:()=>{const uses=componentsOf(m,process)
   return controlFamilies.map(([k,title])=>({title,noun:'controls',active:'Protects a component this process uses',
    tiles:technical.controls.filter(c=>c.family===k).map(c=>({url:'security/'+c.id,title:c.title,active:!!uses&&c.components.some(id=>uses.includes(id))}))})).filter(g=>g.tiles.length)},
  // The site map: each experience component with its screens in navigation order. A component opens on its first.
  screens:()=>technical.components.filter(c=>c.layer==='layer.experience').map(c=>({id:c.id,url:'technical/'+c.id,title:c.title,noun:'screens',active:'Used by this persona',
   tiles:experience.screens.filter(s=>s.component===c.id)
    .map((s,i)=>({url:'screens/'+s.id,title:s.title,tag:(i?'':'Home · ')+screenTypes[s.type],active:s.personas.includes(persona?.id)}))})),
  personas:()=>Object.entries(personaKinds).map(([k,title])=>({title,noun:'personas',active:'Takes part in this process',
   tiles:m.personas.filter(p=>p.kind===k).map(p=>({url:'personas/'+p.id,title:p.title,active:!!process?.personas.includes(p.id)}))})).filter(g=>g.tiles.length)
 }
 const chosen=['processes','requirements','screens'].includes(kind)?persona:process
 // With a process or persona chosen, the map keeps only the rows that hold one of its items. Each row keeps its
 // number and color, so a row looks the same whichever process or persona is chosen.
 const all=groupsOf[kind]?.().map((g,i)=>({...g,number:i}))
 const groups=chosen?all?.filter(g=>g.tiles.some(t=>t.active)):all
 const highlighted=text=>chosen?'Highlighted for “'+chosen.title+'”'+(all?' · '+groups.length+' of '+all.length+' rows':''):text
 const entity=technical.entities.find(e=>e.key===focus)||technical.entities.find(e=>e.key===technical.focusEntity)
 const edges=technical.relationships.filter(r=>r.parent===entity.key||r.child===entity.key)
 const labels={
  capabilities:['Capabilities',highlighted(m.capabilities.length+' capabilities in '+business.capabilityGroups.length+' groups')],
  trace:['Capability tree',process?'Highlighted for “'+process.title+'”':m.outcomes.length+' outcomes, '+m.capabilities.length+' capabilities and the '+technical.components.filter(k=>k.capabilities?.length).length+' components that support them'],
  outcomes:['Outcomes',highlighted(m.outcomes.length+(m.outcomes.length===1?' outcome':' outcomes')+' by category')],
  kpis:['KPI catalog',highlighted(m.measures.length+' measures for '+m.outcomes.length+(m.outcomes.length===1?' outcome':' outcomes'))],
  processes:['Processes',highlighted(m.processes.length+' processes and their '+stepsOf(m).length+' steps')],
  requirements:['Requirements',highlighted(functional.requirements.length+' requirements for the steps of '+m.processes.length+' processes')],
  security:['Security and privacy',highlighted(technical.controls.length+' controls by what they protect against')],
  screens:['Screens',highlighted(experience.screens.length+' screens in '+technical.components.filter(c=>c.layer==='layer.experience').length+' experience components')],
  components:['Components',highlighted(technical.components.length+' components in '+technical.layers.length+' layers')],
  personas:['Personas',highlighted(m.personas.length+' personas by their relationship to the agency')],
  challenges:['Business challenges',highlighted(business.challenges.length+' challenges and the requirements that answer them')],
  swimlanes:['Process swimlanes',path.title+' · '+path.steps.length+(path.steps.length===1?' step':' steps')],
  datamodel:['Data model',technical.entities.length+' records and '+technical.relationships.length+' references'],
  relationships:['Entity relationships',entity.title+' · '+edges.length+(edges.length===1?' direct link':' direct links')],
  lifecycles:['Lifecycles',life?life.title+' · '+life.states.length+' states, '+life.transitions.length+' transitions':'No lifecycles'],
  drivers:['Value driver tree',outcome.title+' · '+measures.length+(measures.length===1?' measure, ':' measures, ')+movers+(movers===1?' way to move it':' ways to move them')]
 }
 return {m,kind,path,process,entity,edges,life,tree,labels,groups}
}
// The width of a text in units of its font size. It is an estimate, which the drawings use to wrap lines.
const textUnits=t=>[...t].reduce((n,ch)=>n+(/[ilIjt fr.,’]/.test(ch) ? .34 : /[MWmw]/.test(ch)?.92:/[A-Z]/.test(ch)?.74:.58),0)
// A swimlane's step box is 92 wide and holds three lines of its title at size 13, below the step's number.
// The build checks every step title against it and gives the reason one doesn't fit.
export const stepBox=92
export function stepTitleTrouble(title){
 const size=13,words=title.split(' '),wide=words.find(w=>textUnits(w)*size>stepBox-2)
 if(wide)return 'the word “'+wide+'” is wider than the box'
 let lines=1,line=''
 for(const word of words){if(line&&textUnits(line+' '+word)*size>stepBox-8){lines++;line=word}else line=line?line+' '+word:word}
 if(lines>3)return 'it takes '+lines+' lines, and the box holds 3'
}
export function librarySVG(ctx,interactive=false){
 const {m,kind,path,process,entity,edges,life,tree,labels}=ctx
 const [title,subtitle]=labels[kind]
 const {business,technical}=m.referenceModels
 const root='#'+m.id.split('.').at(-1)+'/'
 const ink='#163548',slate='#456275',line='#cfdddf',white='#fff'
 const colors=[['#00675e','#e1f4ee'],['#265590','#e8f0fd'],['#654688','#f1ecf9'],['#885511','#fbf1da'],['#8c4355','#faeaee'],['#286576','#e3f3f6']]
 const xml=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
 const rect=(x,y,w,h,fill,stroke='none',r=9,sw=1)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`
 const dot=(x,y,r,fill)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`
 const rule=(d,c=line,w=2)=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linejoin="round"/>`
 const txt=(x,y,s,size=16,weight=500,c=ink,a='start')=>`<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}" fill="${c}" text-anchor="${a}" dominant-baseline="central">${xml(s)}</text>`
 const units=textUnits
 // The largest font size, up to size, at which a single line of text fits the width.
 const fit=(s,width,size)=>Math.min(size,Math.floor(width/Math.max(units(s),1)*10)/10)
 const lineCount=(s,width,size)=>{
  let lines=1,line=''
  for(const word of s.split(' ')){
   if(line&&units(line+' '+word)*size>width){lines++;line=word}
   else line=line?line+' '+word:word
  }
  return lines
 }
 const wrap=(x,y,s,width,size=16,c=ink,weight=600,a='middle')=>{
  const words=s.split(' '),lines=[words.shift()]
  for(const word of words){
   if(units(lines.at(-1)+' '+word)*size>width)lines.push(word)
   else lines[lines.length-1]+=' '+word
  }
  return lines.map((l,i)=>txt(x,y+(i-(lines.length-1)/2)*(size+4),l,size,weight,c,a)).join('')
 }
 const hit=(url,label,body,attrs='')=>interactive?`<a href="${xml(root+url)}" aria-label="${xml(label)}"${attrs}><title>${xml(label)}</title>${body}</a>`:body
 const item=(xs,id)=>xs.find(x=>x.id===id)
 const number=(x,y,i,c)=>dot(x,y,13,c)+txt(x,y,i+1,14,700,white,'middle')
 let body='',height=0,width=1120
 // A group map: each group is a tinted band with its name on the left and a tile for each of its items.
 // A filled tile is one the chosen process uses. A tag, such as Result, sits above a tile's title.
 function groupView(){
  let y=0
  ctx.groups.forEach(g=>{
   const i=g.number
   // A tile is at least a third of the band wide, so a group of one or two stays the size of the others.
   const [c,tint]=colors[i%colors.length],cols=Math.min(5,g.tiles.length),rows=Math.ceil(g.tiles.length/cols),w=864/Math.max(3,cols)
   const lines=lineCount(g.title,204,18),h=Math.max(rows*96+8,lines*22+70),mid=y+h/2+9
   body+=rect(0,y,1120,h,tint)+rect(0,y+10,5,h-20,c,'none',2)
   body+=txt(22,mid-(lines-1)*11-37,`${String(i+1).padStart(2,'0')}   /   ${g.tiles.length} ${(g.tiles.length===1?g.noun.replace(/ies$/,'y').replace(/s$/,''):g.noun).toUpperCase()}`,12,700,c)+(g.url?hit(g.url,'Details of '+g.title,(interactive?rect(8,y+6,226,h-12,'transparent'):'')+wrap(22,mid,g.title,204,18,c,700,'start')):wrap(22,mid,g.title,204,18,c,700,'start'))
   const first=y+(h-(rows*96-10))/2
   g.tiles.forEach((t,j)=>{
    const x=246+(j%cols)*w,top=first+Math.floor(j/cols)*96
    body+=hit(t.url,t.title+(t.tag?' · '+t.tag:'')+(t.active?' · '+g.active:''),
     rect(x,top,w-8,86,t.active?c:white,t.active?c:line)+
     (t.tag?txt(x+(w-8)/2,top+16,t.tag.toUpperCase(),fit(t.tag.toUpperCase(),w-23,10),700,t.active?white:c,'middle')+wrap(x+(w-8)/2,top+49,t.title,w-23,15,t.active?white:ink):wrap(x+(w-8)/2,top+43,t.title,w-23,16,t.active?white:ink)))
   })
   y+=h+10
  })
  height=y-10
 }
 function laneView(){
  const lanes=[...new Set(path.steps.map(s=>s.persona))]
  // Every step has the same width, so a short process draws a small diagram and a long one scrolls.
  // The downloaded file keeps room for its header.
  // A step box is just wide enough for the longest word in a step title, such as "completeness",
  // so a process of four steps fits the page beside the inspector.
  const left=168,dx=stepBox+28,dy=106
  width=Math.max(left+dx*path.steps.length,interactive?0:760)
  const points=path.steps.map((s,i)=>({x:left+i*dx+dx/2,y:dy*(lanes.indexOf(s.persona)+.5),lane:lanes.indexOf(s.persona)}))
  lanes.forEach((id,i)=>{
   const [c,tint]=colors[i%colors.length],y=i*dy
   body+=rect(0,y,width,dy-5,tint)+rect(0,y+8,5,dy-21,c,'none',2)+hit('personas/'+id,'Details of '+item(m.personas,id).title,
    (interactive?rect(8,y+6,left-16,dy-17,'transparent'):'')+wrap(18,y+dy/2-2,item(m.personas,id).title,left-27,17,c,700,'start'))
  })
  points.forEach(({x,y,lane},i)=>{
   const c=colors[lane%colors.length][0],s=path.steps[i],w=stepBox
   if(i){
    const p=points[i-1],end=x-w/2-3
    body+=rule(`M${p.x+w/2} ${p.y} H${x-dx/2} V${y} H${end}`,slate,2.5)+`<path d="M${end} ${y}l-8 -5v10Z" fill="${slate}"/>`
   }
   body+=hit('processes/'+s.id,`${i+1}. ${s.title}. ${s.handoff}`,
    rect(x-w/2,y-45,w,87,white,c,10,1.7)+number(x-w/2+14,y-34,i,c)+wrap(x,y+7,s.title,w-8,13,c,700))
  })
  height=lanes.length*dy-5
 }
 // The whole data model. A record sits to the right of every record it refers to, so references read left to
 // right, as in the single-record view. Within a column, records are ordered near the records they link to, to
 // keep lines short. A line ends with a dot at the record that holds the reference. A record that refers to
 // another record of its own kind has a loop above it. Each record opens its details.
 function modelView(){
  const {entities,relationships:rels}=technical,keys=entities.map(e=>e.key)
  const rank=Object.fromEntries(keys.map(k=>[k,0]))
  for(let i=0;i<keys.length;i++)for(const r of rels)if(r.parent!==r.child&&rank[r.child]<rank[r.parent]+1)rank[r.child]=rank[r.parent]+1
  const columns=[];for(const k of keys)(columns[rank[k]]??=[]).push(k)
  const pos={},place=()=>columns.forEach(col=>col.forEach((k,i)=>pos[k]=i-(col.length-1)/2))
  const mean=(k,side)=>{const xs=rels.filter(r=>r.parent!==r.child&&r[side]===k).map(r=>pos[side==='child'?r.parent:r.child]);return xs.length?xs.reduce((a,b)=>a+b)/xs.length:pos[k]}
  place()
  for(let sweep=0;sweep<6;sweep++){
   const order=sweep%2?[...columns.keys()].reverse():[...columns.keys()]
   for(const c of order){columns[c].sort((a,b)=>mean(a,sweep%2?'parent':'child')-mean(b,sweep%2?'parent':'child'));place()}
  }
  const bw=212,bh=56,pitch=292,row=72,top=34,tallest=Math.max(...columns.map(c=>c.length))
  const xy=k=>{const c=rank[k],col=columns[c],i=col.indexOf(k);return [10+c*pitch,top+(tallest-col.length)*row/2+i*row]}
  const [c,tint]=colors[1]
  for(const r of rels){
   const [px,py]=xy(r.parent),[cx,cy]=xy(r.child)
   if(r.parent===r.child){body+=rule(`M${px+bw-56} ${py} C${px+bw-56} ${py-26} ${px+bw-8} ${py-26} ${px+bw-8} ${py}`,slate,1.5);continue}
   const x1=px+bw,y1=py+bh/2,x2=cx,y2=cy+bh/2,d=Math.max(46,(x2-x1)/2)
   body+=`<path d="M${x1} ${y1} C${x1+d} ${y1} ${x2-d} ${y2} ${x2} ${y2}" stroke="${slate}" stroke-opacity=".55" stroke-width="1.5" fill="none"/>`+dot(x2,y2,3.5,slate)
  }
  for(const e of entities){
   const [x,y]=xy(e.key)
   body+=hit('technical/data-'+e.key,e.title+', key '+e.key,rect(x,y,bw,bh,tint,c,8,1.5)+txt(x+14,y+19,e.title,fit(e.title,bw-28,16),700,c)+txt(x+14,y+40,e.key,13,500,slate))
  }
  width=Math.max(1120,20+(columns.length-1)*pitch+bw)
  height=top+tallest*row
 }
 function relationView(){
  const left=edges.filter(e=>e.child===entity.key&&e.parent!==entity.key)
  const right=edges.filter(e=>e.parent===entity.key&&e.child!==entity.key)
  const loops=edges.filter(e=>e.parent===e.child)
  const cardHeight=104+entity.fields.length*26
  const area=Math.max(260,cardHeight+16,Math.max(left.length,right.length)*92)
  const mid=40+area/2,cy=mid-cardHeight/2
  ;['REFERENCES','SELECTED ENTITY','REFERENCED BY'].forEach((s,i)=>body+=txt([152,560,968][i],16,s,14,700,slate,'middle'))
  for(const [i,side] of [left,right].entries()){
   const [c,tint]=colors[i],x=i?816:0,port=i?715:405,end=i?816:304
   if(!side.length)body+=txt(x+152,mid,'No links in this direction',16,500,slate,'middle')
   side.forEach((e,j)=>{
    const key=i?e.child:e.parent,node=technical.entities.find(n=>n.key===key)
    const y=mid+(j-(side.length-1)/2)*92,center=(port+end)/2
    body+=rule(`M${port} ${mid} H${center} V${y} H${end}`,c)+dot(end,y,4,c)
    body+=hit('technical/data-'+key,`${node.title}, via ${e.field}`,
     rect(x,y-37,304,74,tint,c)+txt(x+18,y-13,node.title,18,700,c)+txt(x+18,y+13,`via ${e.field}`,15,500,ink))
   })
  }
  let centerCard=rect(405,cy,310,cardHeight,white,ink,12,2)+rect(405,cy,310,52,ink,'none',10)+rect(405,cy+35,310,17,ink,'none',0)+txt(560,cy+26,entity.title,21,700,white,'middle')
  centerCard+=txt(423,cy+75,entity.key,17,700)+txt(697,cy+75,'KEY',13,700,slate,'end')+rule(`M423 ${cy+94}h274`)
  entity.fields.forEach((f,i)=>{
   const y=cy+114+i*26,ref=left.some(e=>e.field===f),loop=loops.some(e=>e.field===f)
   centerCard+=txt(423,y,f,16,ref||loop?700:500,ref?colors[0][0]:ink)
   if(ref||loop)centerCard+=txt(697,y,loop?'SELF':'REF',13,700,ref?colors[0][0]:slate,'end')
  })
  body+=hit('technical/data-'+entity.key,'Details of '+entity.title,centerCard)
  height=area+40
  if(loops.length){
   body+=txt(560,height+16,'A record can refer to another record of this type through '+loops.map(e=>e.field).join(', ')+'.',16,500,slate,'middle')
   height+=36
  }
 }
 // Lifecycle: states in a row. Transitions forward arc above, transitions back arc below.
 // Each arc takes the lowest level free of overlapping arcs, so labels never collide.
 function lifecycleView(){
  const {states,transitions}=life,n=states.length,margin=46,slot=(1120-margin)/n,bw=slot-34,bh=84
  const at=id=>states.findIndex(x=>x.id===id)
  const arcs=transitions.map(t=>{
   const a=at(t.from),b=at(t.to)
   return {t,a,b,up:b>a,lo:Math.min(a,b),hi:Math.max(a,b)}
  }).sort((p,q)=>(p.hi-p.lo)-(q.hi-q.lo)||p.lo-q.lo)
  const levels={true:[],false:[]}
  for(const arc of arcs){
   const rows=levels[arc.up]
   let level=rows.findIndex(row=>row.every(o=>o.hi<=arc.lo||o.lo>=arc.hi))
   if(level<0){level=rows.length;rows.push([])}
   rows[level].push(arc)
   arc.level=level
  }
  const gap=30,above=levels.true.length,below=levels.false.length
  const top=24+above*gap,bottom=top+bh
  const cx=i=>margin+i*slot+slot/2
  // Spread each box's arc ends along its edge so arcs nest instead of crossing: ends from
  // states to the left come first, then ends toward states to the right, each nearest-last.
  const ends=new Map()
  for(const arc of arcs)for(const [box,other] of [[arc.a,arc.b],[arc.b,arc.a]]){
   const key=box+':'+arc.up
   if(!ends.has(key))ends.set(key,[])
   ends.get(key).push({arc,other,start:box===arc.a})
  }
  for(const [key,list] of ends){
   const box=Number(key.split(':')[0])
   list.sort((p,q)=>(p.other>box)-(q.other>box)||q.other-p.other||(p.start?1:-1))
   list.forEach((e,k)=>{e.arc[e.start?'x1':'x2']=cx(box)-bw/2+(k+1)*bw/(list.length+1)})
  }
  const forward=slate,back=colors[3][0]
  for(const arc of arcs){
   const c=arc.up?forward:back,edge=arc.up?top:bottom,y=arc.up?top-16-arc.level*gap:bottom+16+arc.level*gap
   const tip=arc.up?edge-2:edge+2,dir=arc.up?-1:1
   body+=rule(`M${arc.x1} ${edge} V${y} H${arc.x2} V${tip}`,c,1.8)+`<path d="M${arc.x2} ${tip}l-5 ${dir*9}h10Z" fill="${c}"/>`
   // Place the label in the widest stretch of the arc that no higher arc's vertical line crosses.
   const lo=Math.min(arc.x1,arc.x2),hi=Math.max(arc.x1,arc.x2)
   const posts=arcs.filter(o=>o.up===arc.up&&o.level>arc.level).flatMap(o=>[o.x1,o.x2]).filter(x=>x>lo&&x<hi)
   const marks=[lo,...posts.sort((p,q)=>p-q),hi]
   let mid=(lo+hi)/2,widest=-1
   for(let k=1;k<marks.length;k++)if(marks[k]-marks[k-1]>widest){widest=marks[k]-marks[k-1];mid=(marks[k]+marks[k-1])/2}
   const label=arc.t.label,lw=units(label)*13+16
   body+=hit('functional/'+arc.t.id,`${label}: ${item(states,arc.t.from).title} to ${item(states,arc.t.to).title}. ${arc.t.event}`,
    rect(mid-lw/2,y-11,lw,22,white,c,11)+txt(mid,y,label,13,600,c,'middle'))
  }
  body+=dot(12,top+bh/2,7,ink)+rule(`M19 ${top+bh/2}H${cx(0)-bw/2-3}`,ink,2)+`<path d="M${cx(0)-bw/2-2} ${top+bh/2}l-9 -5v10Z" fill="${ink}"/>`
  states.forEach((st,i)=>{
   const x=cx(i)-bw/2,final=st.final,[c,tint]=final?colors[0]:colors[1]
   const tag=st.id===life.initial?'START':final?'FINAL':''
   body+=hit('functional/'+st.id,`${st.title}${tag?' · '+tag.toLowerCase()+' state':''}. ${st.description}`,
    rect(x,top,bw,bh,final?tint:white,c,10,final?2.5:1.7)+(tag?txt(x+bw/2,top+17,tag,11,700,c,'middle'):'')+wrap(x+bw/2,top+bh/2+(tag?7:0),st.title,bw-18,16,c,700))
  })
  height=bottom+(below?16+below*gap:0)+10
 }
 // Value driver tree: the outcome on the left, its measures in the middle, and on the right what
 // moves each measure: the requirements that name it.
 // The trace map, on the Capabilities page's Tree tab: the domain's outcomes, its capabilities in their groups and the components that support them, in
 // three columns. A requirement links its capability to the outcome of the measure it moves, and a component lists
 // the capabilities it supports. On the page, each tile and line names in data-trace every item whose selection
 // lights it. A selection lights what it links to and walks on away from itself, never back: an outcome lights its
 // capabilities and their components, but not those components' other capabilities. A chosen process fills the
 // capabilities it uses and the components it relies on.
 function traceView(){
  const ow=250,cx=390,cw=320,kx=870,kw=250,top=34,gap=6
  const outcomeOf=Object.fromEntries(m.measures.map(x=>[x.id,x.outcome]))
  const comps=technical.components.filter(k=>k.capabilities?.length)
  const pairs=xs=>[...new Set(xs)].map(s=>s.split(' '))
  const OC=pairs(m.referenceModels.functional.requirements.filter(q=>q.capability&&outcomeOf[q.measure]).map(q=>outcomeOf[q.measure]+' '+q.capability))
  const CK=pairs(comps.flatMap(k=>k.capabilities.map(c=>c+' '+k.id)))
  const lit={},light=(el,by)=>(lit[el]||=new Set()).add(by)
  for(const {id:o} of m.outcomes){light(o,o);for(const [a,c] of OC)if(a===o){light(c,o);light(o+'>'+c,o);for(const [b,k] of CK)if(b===c){light(k,o);light(c+'>'+k,o)}}}
  for(const {id:c} of m.capabilities){light(c,c);for(const [o,b] of OC)if(b===c){light(o,c);light(o+'>'+c,c)}for(const [b,k] of CK)if(b===c){light(k,c);light(c+'>'+k,c)}}
  for(const {id:k} of comps){light(k,k);for(const [c,b] of CK)if(b===k){light(c,k);light(c+'>'+k,k);for(const [o,d] of OC)if(d===c){light(o,k);light(o+'>'+c,k)}}}
  const trace=el=>interactive?' data-trace="'+[...(lit[el]||[])].join(' ')+'"':''
  const uses=componentsOf(m,process)
  const tile=(t,kindName,url,x,w,size,c,on)=>hit(url,kindName+' · '+t.title+(on?' · '+(kindName==='Capability'?'Used in this process':'Used by this process'):''),
   rect(x,t.y,w,t.h,on?c:white,c,8,1.5)+wrap(x+14,t.y+t.h/2,t.title,w-28,size,on?white:ink,600,'start'),' data-id="'+t.id+'"'+trace(t.id))
  // Capabilities, in their groups.
  const at={},tiles=[]
  let y=top
  business.capabilityGroups.forEach((g,i)=>{
   const [c]=colors[i%colors.length]
   tiles.push(txt(cx,y+8,g.title.toUpperCase(),11,700,c))
   y+=22
   for(const id of g.capabilities){
    const t={id,title:item(m.capabilities,id).title},h=lineCount(t.title,cw-28,14)*18+16
    Object.assign(t,{y,h});at[id]=t
    tiles.push(tile(t,'Capability','capabilities/'+id,cx,cw,14,c,!!process?.capabilities.includes(id)))
    y+=h+gap
   }
   y+=14
  })
  const capBottom=y-20,mid=ids=>{const ys=ids.filter(id=>at[id]).map(id=>at[id].y+at[id].h/2);return ys.length?ys.reduce((a,b)=>a+b)/ys.length:Infinity}
  // Components, in their layers, each layer ordered by where its capabilities sit, and the column centered.
  const layers=technical.layers.map((l,i)=>({l,i,ks:comps.filter(k=>k.layer===l.id).sort((a,b)=>mid(a.capabilities)-mid(b.capabilities))})).filter(x=>x.ks.length)
  const sized=layers.map(x=>({...x,ks:x.ks.map(k=>({id:k.id,title:k.title,h:lineCount(k.title,kw-28,14)*18+16}))}))
  const total=sized.reduce((n,x)=>n+22+x.ks.reduce((s,k)=>s+k.h+gap,0)+14,0)-20
  y=Math.max(top,top+(capBottom-top-total)/2)
  for(const {l,i,ks} of sized){
   const [c]=colors[i%colors.length]
   tiles.push(txt(kx,y+8,l.title.toUpperCase(),11,700,c))
   y+=22
   for(const k of ks){k.y=y;at[k.id]=k;tiles.push(tile(k,'Component','technical/'+k.id,kx,kw,14,c,!!uses?.includes(k.id)));y+=k.h+gap}
   y+=14
  }
  const compBottom=y-20
  // Outcomes, each level with the middle of the capabilities it reaches, pushed down so none overlap.
  y=top
  const outs=m.outcomes.map(o=>({id:o.id,title:o.title,h:lineCount(o.title,ow-28,15)*19+20})).map(o=>({...o,want:mid(OC.filter(p=>p[0]===o.id).map(p=>p[1]))-o.h/2})).sort((a,b)=>a.want-b.want)
  for(const o of outs){o.y=Math.max(y,Number.isFinite(o.want)?o.want:y);at[o.id]=o;y=o.y+o.h+gap*2
   tiles.push(hit('outcomes/'+o.id,'Outcome · '+o.title,rect(0,o.y,ow,o.h,white,ink,8,1.5)+wrap(14,o.y+o.h/2,o.title,ow-28,15,ink,700,'start'),' data-id="'+o.id+'"'+trace(o.id)))}
  const center=id=>at[id].y+at[id].h/2
  const curve=(x1,a,x2,b)=>'<path d="M'+x1+' '+center(a)+'C'+(x1+70)+' '+center(a)+' '+(x2-70)+' '+center(b)+' '+x2+' '+center(b)+'" stroke="'+line+'" stroke-width="1.6" fill="none"'+trace(a+'>'+b)+'/>'
  body+='<g class="traceMap">'+OC.map(([o,c])=>curve(ow,o,cx,c)).join('')+CK.map(([c,k])=>curve(cx+cw,c,kx,k)).join('')+
   txt(0,10,'OUTCOMES',12,700,slate)+txt(cx,10,'CAPABILITIES',12,700,slate)+txt(kx,10,'COMPONENTS',12,700,slate)+tiles.join('')+'</g>'
  height=Math.max(capBottom,compBottom,y-gap*2)
 }
 function driverView(){
  const rootW=210,dx=250,dw=270,lx=560,lw=560,gap=10,groupGap=26
  let y=0
  const groups=tree.measures.map((measure,i)=>{
   const [c,tint]=colors[i%colors.length]
   const movers=[...measure.requirements.map(q=>({kind:'Requirement',url:'functional/'+q.id,title:q.title,caps:item(m.capabilities,q.capability).title}))]
   const boxes=movers.map(mover=>{
    const h=lineCount(mover.title,lw-170,15)*20+lineCount(mover.caps,lw-40,13)*17+30
    const box={...mover,y,h}
    y+=h+gap
    return box
   })
   const h=lineCount(measure.measure,dw-30,16)*21+48
   const top=boxes.length?boxes[0].y:y,bottom=boxes.length?boxes.at(-1).y+boxes.at(-1).h:y+h
   const group={measure,c,tint,boxes,y:Math.max(top,(top+bottom-h)/2),h}
   y=Math.max(bottom,group.y+h)+groupGap
   return group
  })
  height=y-groupGap
  const rootH=lineCount(tree.title,rootW-28,17)*22+lineCount(tree.description,rootW-28,13)*17+40,rootY=Math.max(0,(height-rootH)/2)
  height=Math.max(height,rootH)
  body+=hit('outcomes/'+tree.id,'Outcome · '+tree.title,rect(0,rootY,rootW,rootH,ink,'none',12)+
   wrap(rootW/2,rootY+12+lineCount(tree.title,rootW-28,17)*11,tree.title,rootW-28,17,white,700)+
   wrap(rootW/2,rootY+rootH-14-lineCount(tree.description,rootW-28,13)*8.5,tree.description,rootW-28,13,white,500))
  const spine=(dx+rootW)/2
  for(const g of groups){
   const mid=g.y+g.h/2
   body+=rule(`M${rootW} ${rootY+rootH/2}H${spine}V${mid}H${dx-2}`,slate,1.6)
   const leverSpine=(dx+dw+lx)/2
   for(const b of g.boxes){
    const lm=b.y+b.h/2
    body+=rule(`M${dx+dw} ${mid}H${leverSpine}V${lm}H${lx-2}`,g.c,1.6)
    const bw=units(b.kind)*12+18
    const outline=`<rect x="${lx}" y="${b.y}" width="${lw}" height="${b.h}" rx="9" fill="${white}" stroke="${g.c}" stroke-width="1.5"/>`
    const titleLines=lineCount(b.title,lw-170,15)
    body+=hit(b.url,`${b.kind} · ${b.title}`,outline+
     wrap(lx+16,b.y+14+titleLines*10,b.title,lw-170,15,ink,600,'start')+
     rect(lx+lw-bw-12,b.y+10,bw,22,g.tint,g.c,11)+txt(lx+lw-12-bw/2,b.y+21,b.kind,12,700,g.c,'middle')+
     wrap(lx+16,b.y+b.h-12-lineCount(b.caps,lw-40,13)*8.5,b.caps,lw-40,13,slate,500,'start'))
   }
   const label=g.measure.kind==='result'?'RESULT MEASURE':'DRIVER MEASURE',tl=lineCount(g.measure.measure,dw-30,16)
   body+=hit('kpis/'+g.measure.id,`${g.measure.kind==='result'?'Result':'Driver'} measure · ${g.measure.measure}`,rect(dx,g.y,dw,g.h,g.tint,g.c,10,1.5)+
    txt(dx+15,g.y+20,label,11,700,g.c)+
    wrap(dx+15,g.y+34+tl*10.5,g.measure.measure,dw-30,16,ink,700,'start'))
  }
 }
 const draw={screens:groupView,security:groupView,capabilities:groupView,trace:traceView,outcomes:groupView,kpis:groupView,challenges:groupView,processes:groupView,personas:groupView,requirements:groupView,swimlanes:laneView,datamodel:modelView,relationships:relationView,lifecycles:lifecycleView,drivers:driverView}
 draw[kind]()
 const header=interactive?'':txt(22,31,title,24,700)+txt(22,64,subtitle,17,500,slate)+txt(width+18,31,m.title,19,700,ink,'end')+txt(width+18,64,m.release,15,500,slate,'end')
 const h=interactive?height+14:height+118,w=interactive?width+14:width+40
 // A swimlane, and any diagram wider than the page, keeps its size on screen and scrolls, so its text stays readable.
 const scroll=interactive&&(kind==='swimlanes'||width>1120)?` style="width:${w}px;min-width:${w}px"`:''
 return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"${scroll} role="${interactive?'group':'img'}" aria-label="${xml(title+' · '+subtitle)}" font-family="Segoe UI, Arial, sans-serif"><title>${xml(title+' · '+m.title)}</title><desc>${xml(subtitle)}</desc>${rect(0,0,w,h,white,'none',0)}${header}<g transform="translate(${interactive?'7 7':'20 94'})">${body}</g></svg>\n`
}
