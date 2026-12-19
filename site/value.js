// The outcome and measure pages of the Business Reference Model.

// The outcomes page has a map of the outcomes by category, and a card for each outcome under its category. An outcome's own page draws its driver tree. A chosen process keeps the outcomes it measures.
function outcomeList(m,focus,process){
 const root=page(m),shown=o=>!process||m.measures.some(x=>x.outcome===o.id&&x.process===process)
 const groups=outcomeCategories.map(c=>{
  const outcomes=m.outcomes.filter(o=>o.category===c.id&&shown(o))
  return outcomes.length?`<h2>${esc(c.title)}</h2>${para(c.description)}`+itemGrid(outcomes.map(o=>itemCard('outcome',{id:o.id,title:o.title,href:root+'/outcomes/'+o.id,highlight:o.id===focus,description:o.description})).join('')):''
 }).join('')
 modelPage(m,'business','Outcomes',{kind:'outcome'},mapListPage(m,'outcomes',process,focus,groups||para('No outcome has a measure in this process.')),focus,
  'Both tabs sort the outcomes into three categories that every domain shares: service, quality and stewardship. Choose a process to highlight the outcomes it measures on the map and keep only those in the list. Select an outcome to see the measures that show progress toward it, and open its full page to see its driver tree.')
 wireMapList('outcomes',p=>outcomeList(m,null,p))
}

// The KPI catalog has a map of the measures under their outcomes, and a card for each measure.
// Its formula, unit, frequency, records and owner are in the Details panel. A chosen process keeps the measures it owns.
function kpiCatalog(m,focus,process){
 const root=page(m),order={result:0,driver:1}
 const groups=m.outcomes.map(o=>{
  const measures=m.measures.filter(x=>x.outcome===o.id&&(!process||x.process===process)).sort((a,b)=>order[a.kind]-order[b.kind])
  return measures.length?`<h2 class="kindIcon" data-kind="outcome">${esc(o.title)}</h2>`+itemGrid(measures.map(x=>itemCard('measure',{id:x.id,title:x.measure,href:root+'/kpis/'+x.id,highlight:x.id===focus,description:x.title})).join('')):''
 }).join('')
 modelPage(m,'business','KPI catalog',{kind:'measure'},mapListPage(m,'kpis',process,focus,groups||para('No measure belongs to this process.')),focus,
  'Each card is a key performance indicator, under the outcome it shows progress toward. Result measures come first, and the map marks them. Choose a process to highlight the measures it owns on the map and keep only those in the list. Select a measure to see exactly how to calculate it, where the numbers come from and who owns it.')
 wireMapList('kpis',p=>kpiCatalog(m,null,p))
}
