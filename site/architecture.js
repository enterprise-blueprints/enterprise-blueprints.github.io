// The logical architecture: a band for each layer with its components. Given a process, it fills the components
// that process relies on and leaves out the layers that hold none of them. Given an implementation, each tile names
// the product that builds its component. Each tile opens its component in Details.
function architectureView(m,process,implementation){
 const t=m.referenceModels.technical,proc=m.processes.find(p=>p.id===process),active=componentsOf(m,proc)
 const impl=(t.implementations||[]).find(x=>x.id===implementation)
 const layers=t.layers.filter(l=>!active||t.components.some(c=>c.layer===l.id&&active.includes(c.id)))
 const cap=id=>m.capabilities.find(x=>x.id===id)
 const diagram=layer=>{
  const key=layer.id.split('.')[1],[,,path]=layerStyles[key]
  const tiles=t.components.filter(x=>x.layer===layer.id).map(c=>
   `<button type="button" class="archTile${active?.includes(c.id)?' active':''}" data-node="${c.id}" aria-label="${esc(c.title+(active?.includes(c.id)?' · Used in this process':''))}"><span>${esc(c.title)}</span><small>${esc(impl?impl.bindings.find(b=>b.component===c.id).product:c.kind?kindNote(m,c):cap(c.capabilities[0]).title)}</small></button>`)
  return `<div class="archLayer layer-${key}"><div class="layerName"><svg aria-hidden="true" width="23" height="23" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"><path d="${path}"/></svg><strong>${esc(layer.title)}</strong><small>${esc(layer.description)}</small></div><div class="tileRow">${tiles.join('')}</div></div>`
 }
 const caption=(proc?`Highlighted for “${proc.title}” · ${layers.length} of ${t.layers.length} layers`:`${t.components.length} components in ${t.layers.length} layers`)+
  (impl?'. Each tile names the product that builds the component, or the system the agency keeps.':'. Each tile names one capability the component supports, for a system the kind of system it is, and for an AI agent the person who checks it.')
 const file=[t.id,process,implementation].filter(Boolean).join('.')+'.svg'
 return `<section class="archBoard box" id="architectureView"${impl?` data-implementation="${esc(impl.id)}"`:''} aria-label="Logical architecture"><div class="archHead"><div class="kicker">${impl?esc(impl.vendor)+' implementation':'Logical architecture'}</div>`+
  `<a class="secondaryBtn" download="${esc(file)}" href="data:image/svg+xml;charset=utf-8,${encodeURIComponent(architectureSVG(m,active,impl))}">Download SVG ↓</a></div>`+
  `${impl?'':`<h2>${esc(t.pattern)}</h2>`}<p class="archHint">${esc(caption)}</p>${layers.map(diagram).join('')}</section>`
}

// An implementation's page shows the products that build each component. When the implementation describes where
// it runs, a Deployment tab beside them draws its zones, nodes and connections, and lists the connections by number.
function implementationViews(m,id){
 const x=m.referenceModels.technical.implementations.find(y=>y.id===id),products=architectureView(m,null,id)
 return x?.nodes?viewTabs('Implementation views',[['products','Products',products],['deployment','Deployment',deploymentView(m,x)]],'products'):products
}
function deploymentView(m,x){
 const t=m.referenceModels.technical,title=id=>x.nodes.find(n=>n.id===id).title
 const items=x.connections.map(c=>`<li><strong>${esc(c.between.map(title).join(' and '))}</strong> · ${esc(c.method)}${c.integrations.length?'<br>Carries '+c.integrations.map(id=>link(page(m)+'/technical/'+id,integrationTitle(t,t.integrations.find(y=>y.id===id)))).join(', '):'. Carries no integration: the first reads the data it shows from the second.'}</li>`)
 const file=[slug(m),'deployment',x.id].join('.')+'.svg'
 return `<section class="deployment" id="deploymentView" aria-label="Deployment">${para(x.hosting)}<div class="visualPanel"><div class="visualTools"><span class="mapCaption">Each band is a zone, from the public at the top, and each box a node, with the components it runs. Solid lines carry integrations, and dashed lines read data. Select a component to see how this implementation builds it.</span>`+
  `<a class="secondaryBtn" download="${esc(file)}" href="data:image/svg+xml;charset=utf-8,${encodeURIComponent(deploymentSVG(m,x))}">Download SVG ↓</a></div>`+
  `<figure><div class="visualScroll" tabindex="0" role="region" aria-label="${esc('Deployment of '+x.title)}">${deploymentSVG(m,x,true)}</div></figure></div><h2>Connections</h2><ol class="connectionList">${items.join('')}</ol></section>`
}

// Selecting a component tile opens it in Details: on an implementation's page, as that implementation builds it.
function wireArchitecture(m){
 const host=$('architectureView')
 if(!host)return
 host.onclick=event=>{
  const target=event.target.closest('button[data-node]')
  const impl=host.dataset?.implementation
  if(target)inspector.open(target,page(m)+(impl?'/implementations/'+impl+'/':'/technical/')+target.dataset.node)
 }
}
