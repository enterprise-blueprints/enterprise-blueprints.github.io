// The requirements, grouped under the process of the step each one helps with, in the order the work happens.
// The Map tab draws each process with its requirements, and the List tab shows a card for each requirement.
// A chosen persona highlights their requirements on the map and keeps only theirs in the list.
function requirementList(m,focus,persona){
 const root=page(m),reqs=m.referenceModels.functional.requirements.filter(q=>!persona||q.persona===persona)
 const groups=m.processes.map(p=>{
  const qs=reqs.filter(q=>q.process===p.id)
  return qs.length?`<h2 class="kindIcon" data-kind="process">${esc(p.title)}</h2>`+itemGrid(qs.map(q=>itemCard('requirement',{id:q.id,title:q.title,href:root+'/functional/'+q.id,highlight:q.id===focus,description:q.statement})).join('')):''
 }).join('')
 modelPage(m,'functional','Requirements',{kind:'requirement'},mapListPage(m,'requirements',persona,focus,groups||para('No requirement helps this persona yet.')),focus,
  'The Map tab shows each process with the requirements for its steps, in the order the work happens, and names the persona each one helps. The List tab shows a card for each requirement, grouped by process. Choose a persona to highlight their requirements on the map and keep only theirs in the list. Select a requirement to see its user story, its business rule with any law or guidance it rests on, its acceptance criteria and how it traces to its outcome, capability, components and records.')
 wireMapList('requirements',p=>requirementList(m,null,p))
}
