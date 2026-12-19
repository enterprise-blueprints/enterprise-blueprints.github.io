// The Data model page. The Map tab draws every record and the references between them, and the List tab shows a
// card for each record. Each record's own page draws it with the records it links to, beside its lifecycle.
function recordsPage(m,focus){
 const ctx=diagramContext(m,'datamodel'),{technical}=m.referenceModels,[,subtitle]=ctx.labels.datamodel,root=page(m)
 if(focus)mapViews.records='list'
 const zoom=`<div class="zoomTools" role="group" aria-label="Zoom"><button type="button" class="secondaryBtn" data-zoom="out" aria-label="Zoom out">−</button><span data-zoom-level aria-live="polite">100%</span><button type="button" class="secondaryBtn" data-zoom="in" aria-label="Zoom in">+</button><button type="button" class="secondaryBtn" data-zoom="fit">Fit</button><button type="button" class="secondaryBtn" data-zoom="actual">100%</button></div>`
 const map=`<div class="visualPanel"><div class="visualTools"><span class="mapCaption">${esc(subtitle)}</span>${zoom}<a class="secondaryBtn" download="${slug(m)}.datamodel.svg" href="data:image/svg+xml;charset=utf-8,${encodeURIComponent(librarySVG(ctx))}">Download SVG ↓</a></div>`+
  `<figure><div class="visualScroll panZoom" tabindex="0" role="region" aria-label="Data model. Drag to pan, and use plus and minus to zoom.">${librarySVG(ctx,true)}</div></figure></div>`+
  para('Each record sits to the right of the records it refers to. A line ends with a dot at the record that holds the reference, and a loop marks a record that refers to another of its own kind. Drag the diagram to move around it. Zoom with the mouse wheel over the diagram, the buttons or the plus and minus keys, and choose Fit to see the whole model.')
 const list=itemGrid(technical.entities.map(x=>itemCard('record',{id:'data-'+x.key,title:x.title,href:root+'/technical/data-'+x.key,highlight:'data-'+x.key===focus,description:x.relationship})).join(''))
 modelPage(m,'technical','Data model',{kind:'record'},viewTabs('Data model views',[['map','Map',map],['list','List',list]],mapViews.records||'map'),focus,
  'The Map tab draws every record and the references between them. The List tab shows a card for each record. Select a record to see its key, fields and relationships, then open its full page to see it drawn with the records it links to, and its lifecycle if it has one.')
 wireViewTabs(view=>{mapViews.records=view})
 wirePanZoom(document.querySelector?.('.panZoom'))
}

// Pan and zoom for a diagram too big to read at once. The diagram starts fitted to its frame. Dragging moves it,
// and a drag never counts as a click on a record. The buttons, the wheel (or a trackpad pinch) over the diagram and
// the plus and minus keys zoom, keeping the point under the pointer, or the center, in place. The arrow keys pan.
function wirePanZoom(host){
 const svg=host?.querySelector?.('svg')
 if(!svg||!host.addEventListener)return
 const [,,W,H]=svg.getAttribute('viewBox').split(' ').map(Number)
 svg.removeAttribute('style');svg.setAttribute('width','100%');svg.setAttribute('height','100%')
 const level=host.closest('.visualPanel')?.querySelector('[data-zoom-level]')
 // z is screen pixels per diagram unit, and (cx,cy) is the diagram point at the frame's center.
 let z=0,cx=W/2,cy=H/2
 const size=()=>[host.clientWidth,host.clientHeight]
 const fitZoom=()=>{const [w,h]=size();return Math.min(w/W,h/H)}
 const clamp=(v,a,b)=>Math.max(a,Math.min(b,v))
 const apply=()=>{
  let [w,h]=size()
  if(!w)return
  // The frame first takes the height of the diagram fitted to its width, within limits, then fits it.
  if(!z){host.style.height=Math.round(Math.min(innerHeight*.75,Math.max(360,w*H/W+24)))+'px';h=host.clientHeight;z=fitZoom();cx=W/2;cy=H/2}
  z=clamp(z,Math.min(fitZoom(),1)*.8,3)
  cx=clamp(cx,0,W);cy=clamp(cy,0,H)
  svg.setAttribute('viewBox',[cx-w/z/2,cy-h/z/2,w/z,h/z].map(n=>+n.toFixed(2)).join(' '))
  if(level)level.textContent=Math.round(z*100)+'%'
 }
 // Zooms by a factor, keeping the diagram point under (px,py), pixels from the frame's corner, where it is.
 const zoomBy=(f,px,py)=>{
  const [w,h]=size()
  if(px===undefined){px=w/2;py=h/2}
  const ux=cx+(px-w/2)/z,uy=cy+(py-h/2)/z
  z=clamp(z*f,Math.min(fitZoom(),1)*.8,3)
  cx=ux-(px-w/2)/z;cy=uy-(py-h/2)/z
  apply()
 }
 const actions={in:()=>zoomBy(1.25),out:()=>zoomBy(.8),fit:()=>{z=0;apply()},actual:()=>{z=1;apply()}}
 host.closest('.visualPanel')?.querySelectorAll('[data-zoom]').forEach(b=>b.onclick=()=>actions[b.dataset.zoom]())
 // The wheel zooms while the pointer is over the diagram, and scrolls the page everywhere else. A wheel that
 // counts in lines, not pixels, moves about 16 pixels a line.
 host.addEventListener('wheel',e=>{
  e.preventDefault()
  const r=host.getBoundingClientRect(),dy=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?host.clientHeight:1)
  zoomBy(Math.exp(-clamp(dy,-120,120)*.0025),e.clientX-r.left,e.clientY-r.top)
 },{passive:false})
 let drag=null,moved=false
 host.addEventListener('pointerdown',e=>{if(e.button===0){drag={x:e.clientX,y:e.clientY,cx,cy,id:e.pointerId};moved=false}})
 host.addEventListener('pointermove',e=>{
  if(!drag)return
  const dx=e.clientX-drag.x,dy=e.clientY-drag.y
  if(!moved&&Math.hypot(dx,dy)<5)return
  if(!moved){moved=true;host.setPointerCapture?.(drag.id);host.classList.add('dragging')}
  cx=drag.cx-dx/z;cy=drag.cy-dy/z
  apply()
 })
 const end=()=>{drag=null;host.classList.remove('dragging')}
 host.addEventListener('pointerup',end);host.addEventListener('pointercancel',end)
 // A drag ends with a click on whatever it started over. Marking it handled stops Details opening a record.
 host.addEventListener('click',e=>{if(moved){e.preventDefault();e.stopPropagation();moved=false}},true)
 host.addEventListener('keydown',e=>{
  const step=60/z,keys={'+':actions.in,'=':actions.in,'-':actions.out,'0':actions.fit,ArrowLeft:()=>{cx-=step;apply()},ArrowRight:()=>{cx+=step;apply()},ArrowUp:()=>{cy-=step;apply()},ArrowDown:()=>{cy+=step;apply()}}
  if(keys[e.key]&&!e.ctrlKey&&!e.metaKey&&!e.altKey){e.preventDefault();keys[e.key]()}
 })
 // The frame has no size while its tab is hidden, so the diagram fits itself once it can be seen.
 if(globalThis.ResizeObserver)new ResizeObserver(apply).observe(host)
 apply()
}

// A process's page draws its swimlane. The inspector beside it starts on the process, and selecting a step
// shows that step. An address that names a step opens its process's page with the step already inspected.
function processPage(m,focus){
 const root=page(m),step=stepsOf(m).find(s=>s.id===focus)
 const process=m.processes.find(p=>p.id===(step?step.process:focus)),at=m.processes.indexOf(process)
 const [prev,next]=[m.processes[at-1],m.processes[at+1]]
 const ctx=diagramContext(m,'swimlanes',process.id)
 const file=[slug(m),'swimlanes',process.id].join('.')+'.svg'
 const download=`<a class="secondaryBtn" download="${file}" href="data:image/svg+xml;charset=utf-8,${encodeURIComponent(librarySVG(ctx))}">Download SVG ↓</a>`
 const go=(p,label)=>`<a class="kindless" href="${root}/processes/${p.id}">${label}</a>`
 document.title=process.title+' · Processes | '+m.title
 $('view').innerHTML=`<section class="visualGuide"><div class="visualLayout"><div>${processHeading(m,process.title,`<a class="kindless" data-page href="${root}/processes">Processes</a> · ${at+1} of ${m.processes.length}`)}
 <p class="lead">Each row is a person, and the arrows follow the work from left to right. Select a step to see what that person does and what they hand on.</p>
 <div class="visualPanel"><div class="visualTools">${download}</div>
 <figure><figcaption>${esc(ctx.labels.swimlanes[1])}</figcaption><div class="visualScroll" tabindex="0" role="region" aria-label="Swimlane of ${esc(process.title)}">${librarySVG(ctx,true)}</div></figure></div>
 <div class="next">${prev?go(prev,'← '+esc(prev.title)):'<span></span>'}${next?go(next,esc(next.title)+' →'):''}</div></div>${inspectorSlot}</div></section>`
 inspector.mount(ctx)
 if(step){
  const href=root+'/processes/'+step.id,a=[...($('view').querySelectorAll?.('a')||[])].find(x=>x.getAttribute('href')===href)
  if(a)inspector.open(a,href)
 }
}

// An outcome's page draws its driver tree: the outcome, the measures that show progress toward it and the
// requirements that move each measure. The inspector beside it starts on the outcome.
function outcomePage(m,id){
 const root=page(m),outcome=m.outcomes.find(o=>o.id===id),at=m.outcomes.indexOf(outcome)
 const [prev,next]=[m.outcomes[at-1],m.outcomes[at+1]]
 const ctx=diagramContext(m,'drivers',outcome.id)
 const file=[slug(m),'drivers',outcome.id].join('.')+'.svg'
 const download=`<a class="secondaryBtn" download="${file}" href="data:image/svg+xml;charset=utf-8,${encodeURIComponent(librarySVG(ctx))}">Download SVG ↓</a>`
 const go=(o,label)=>`<a class="kindless" href="${root}/outcomes/${o.id}">${label}</a>`
 const icon=modelViews.business.find(([path])=>path==='outcomes')[2]
 document.title=outcome.title+' · Outcomes | '+m.title
 $('view').innerHTML=`<section class="visualGuide"><div class="visualLayout"><div><div class="kicker">${link(root+'/business',sections.business[0]+' Reference Model')} › <a class="kindless" data-page href="${root}/outcomes">Outcomes</a> · ${at+1} of ${m.outcomes.length}</div>
 <h1 class="topicHeading"><span class="titleIcon business">${navIcon(icon)}</span>${esc(outcome.title)}</h1>
 <p class="lead">A driver tree starts from the outcome on the left. A result measure shows the outcome itself, and a driver measure shows something a process controls that moves a result. On the right are the requirements that move each measure. Select any box to see its details.</p>
 <div class="visualPanel"><div class="visualTools">${download}</div>
 <figure><figcaption>${esc(ctx.labels.drivers[1])}</figcaption><div class="visualScroll" tabindex="0" role="region" aria-label="Driver tree of ${esc(outcome.title)}">${librarySVG(ctx,true)}</div></figure></div>
 <p class="small">Report recovered hours as capacity. Count financial savings only when the team can name the expense that would fall.</p>
 <div class="next">${prev?go(prev,'← '+esc(prev.title)):'<span></span>'}${next?go(next,esc(next.title)+' →'):''}</div></div>${inspectorSlot}</div></section>`
 inspector.mount(ctx)
}

// A map page shows one kind of item two ways: a group map on the Map tab, drawn like the capability map, and cards
// on the List tab. The Process or Persona choice sits in the tab row because it changes both: it fills the chosen process's
// tiles on the map, or the chosen persona's on the Processes and Requirements maps, and keeps only those items in
// the list. The page opens on the map, or on the list when an item is selected, and remembers the open tab.
const mapViews={}
// A page can bring its own map, as the Components page brings the logical architecture. A page can add tabs after
// the list, each [key, label, diagram kind], as the Capabilities page adds its Tree tab, drawn as the trace map.
function mapListPage(m,kind,chosen,focus,list,custom,extra=[]){
 if(focus)mapViews[kind]='list'
 const ctx=diagramContext(m,kind,chosen)
 const [title]=ctx.labels[kind]
 const by=['processes','requirements','screens'].includes(kind)?['Persona','All personas',m.personas]:['Process','All processes',m.processes]
 const choices=[['',by[1]],...by[2].map(p=>[p.id,p.title])]
 const filter=`<label class="mapFilter">${by[0]} <select data-map-process>${choices.map(([key,name])=>`<option value="${esc(key)}"${key===(chosen||'')?' selected':''}>${esc(name)}</option>`).join('')}</select></label>`
 // A process or persona with nothing on this map leaves no rows to draw.
 const map=custom||(!ctx.groups.length?para(`Nothing on this map belongs to the chosen ${by[0].toLowerCase()}.`):mapPanel(m,ctx,chosen))
 const more=extra.map(([key,label,draw])=>[key,label,mapPanel(m,diagramContext(m,draw,chosen),chosen)])
 return viewTabs(title+' views',[['map','Map',map],['list','List',list],...more],mapViews[kind]||'map',filter)
}
// A drawn map with its caption and a button that downloads it as SVG.
function mapPanel(m,ctx,chosen){
 const [title,subtitle]=ctx.labels[ctx.kind]
 const file=[slug(m),ctx.kind,chosen].filter(Boolean).join('.')+'.svg'
 return `<div class="visualPanel"><div class="visualTools"><span class="mapCaption">${esc(subtitle)}</span><a class="secondaryBtn" download="${file}" href="data:image/svg+xml;charset=utf-8,${encodeURIComponent(librarySVG(ctx))}">Download SVG ↓</a></div>`+
  `<figure><div class="visualScroll" tabindex="0" role="region" aria-label="${esc(title)} map">${librarySVG(ctx,true)}</div></figure></div>`
}
// Selecting a tile on the trace map, on the Capabilities page's Tree tab, lights its trace: each tile and line whose data-trace names it. The stylesheet
// dims the rest while Details shows the tile, so closing Details clears the trace.
function wireTrace(){
 const map=document.querySelector?.('.traceMap')
 map?.addEventListener?.('click',e=>{
  const id=e.target.closest?.('a[data-id]')?.getAttribute('data-id')
  if(!id)return
  for(const el of map.querySelectorAll('.lit'))el.classList.remove('lit')
  for(const el of map.querySelectorAll('[data-trace~="'+id+'"]'))el.classList.add('lit')
 })
}
// Choosing a process or persona redraws the page, keeping the address, the scroll position and the open tab.
function wireMapList(kind,redraw){
 wireViewTabs(view=>{mapViews[kind]=view})
 wireTrace()
 const select=document.querySelector?.('[data-map-process]')
 if(!select)return
 select.onchange=()=>{
  const y=window.scrollY
  redraw(select.value||null)
  window.scrollTo(0,y)
  document.querySelector('[data-map-process]')?.focus({preventScroll:true})
 }
}

