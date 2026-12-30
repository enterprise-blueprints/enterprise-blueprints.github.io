// Validate the domain models, then build the static site into dist/.
// The site is one self-contained page (dist/index.html) plus the public data
// it links to: the domain files, schema, catalog and generated diagrams.
import { librarySVG,diagramContext,stepTitleTrouble } from "../site/visuals.mjs"
import { architectureSVG,layerStyles } from "../site/architecture-svg.mjs"
import { deploymentSVG } from "../site/deployment-svg.mjs"
import { kindStyles, recordKinds, kindLayout, mainLinks } from "../site/kinds.mjs"
import { domainPage, sitemap, noscriptList, slugOf } from "./lib/domain-page.mjs"
import Ajv from "ajv/dist/2020.js"
import { readFileSync, writeFileSync, mkdirSync, readdirSync, rmSync, cpSync, existsSync } from "node:fs"
import assert from "node:assert/strict"

const root = new URL("../", import.meta.url)
const file = name => new URL(name, root)
const read = name => readFileSync(file(name), "utf8")
// The library's published address, for the domain pages' canonical links and the sitemap, which must be absolute.
const siteUrl = (process.env.SITE_URL || "https://enterprise-blueprints.github.io/").replace(/\/?$/, "/")
const out = new URL(process.env.OUT_DIR ? process.env.OUT_DIR.replace(/\/?$/, "/") : "dist/", root)
const save = (name, content) => {
  const target = new URL(name, out)
  mkdirSync(new URL("./", target), { recursive: true })
  writeFileSync(target, content)
}
const validate = new Ajv({ allErrors: true }).compile(JSON.parse(read("data/reference.schema.json")))
// A domain file is named for its level of government and its slug, such as federal-appeals.json or state-courts.json.
const paths = readdirSync(file("data/")).filter(n => /^(federal|state)-[a-z-]+\.json$/.test(n)).sort()
const models = paths.map(name => JSON.parse(read("data/" + name)))
// A slug names one domain across both levels, so its pages and links stay unambiguous.
const fileSlugs = paths.map(n => n.replace(/^(federal|state)-/, ""))
assert.equal(new Set(fileSlugs).size, fileSlugs.length, "Two domain files share a slug: " + fileSlugs.filter((s, i) => fileSlugs.indexOf(s) !== i))
// Shared patterns, such as letters, are defined once. Each domain that adopts one keeps its own copy of the
// parts the pattern fixes, so a domain file still reads on its own, and check() makes sure no copy drifts.
const library = JSON.parse(read("data/shared.json"))
const validateShared = new Ajv({ allErrors: true }).compile(JSON.parse(read("data/shared.schema.json")))
assert(validateShared(library), JSON.stringify(validateShared.errors))
const patterns = new Map(library.patterns.map(p => [p.id, p]))
assert.equal(patterns.size, library.patterns.length, "Duplicate pattern ID")
// Shared records, such as a position, are records several domains hold. A domain's record with the same key keeps
// the shared title and fields, and may add fields of its own.
const sharedRecords = new Map((library.records || []).map(x => [x.key, x]))
assert.equal(sharedRecords.size, (library.records || []).length, "Duplicate shared record key")
// System components that several domains connect to, such as the personnel and payroll system. A domain keeps the
// shared title, kind, owner and description, and its own layer, entities and integrations.
const sharedSystems = new Map((library.components || []).map(x => [x.id, x]))
assert.equal(sharedSystems.size, (library.components || []).length, "Duplicate shared system component")
function check(d) {
  assert(validate(d), JSON.stringify(validate.errors))
  // An overview describes the work without the reference models. Every other domain has all four.
  if (d.level === "overview") assert(!d.referenceModels, "An overview has no reference models")
  else assert(d.referenceModels, "A core domain needs the reference models")
  // An overview describes its systems in `architecture`. A core domain describes them as components.
  assert.equal(!!d.architecture, d.level === "overview", d.id + (d.architecture ? " lists architecture, which only an overview has" : " has no architecture"))
  const records = [...d.processes, ...d.processes.flatMap(p => p.steps || []), ...d.personas, ...d.capabilities, ...d.outcomes, ...d.measures, ...d.valueModels, ...d.sources]
  const r = d.referenceModels
  if (r) {
    records.push(...r.business.capabilityGroups, ...r.business.challenges, ...(r.business.domain.glossary || []), ...r.functional.requirements)
    for (const life of r.functional.lifecycles) records.push(life, ...life.states, ...life.transitions)
    records.push(...r.experience.screens, ...r.technical.controls.filter(x => x.id), ...r.technical.integrations.filter(x => x.id))
  }
  const index = new Map(records.map(x => [x.id, x]))
  assert.equal(index.size, records.length, "Duplicate ID")
  const resolve = id => {
    assert(index.has(id), "Unresolved reference " + id)
    return index.get(id)
  }
  // A process with steps takes its people from them. An overview process, which has no steps, lists them.
  const peopleOf = p => p.personas || [...new Set(p.steps.map(s => s.persona))]
  for (const p of d.processes) {
    peopleOf(p).forEach(resolve)
    p.capabilities.forEach(resolve)
  }
  for (const x of [...d.personas, ...d.capabilities]) {
    assert(d.processes.some(p => peopleOf(p).includes(x.id) || p.capabilities.includes(x.id)), "Unused record " + x.id)
  }
  // Each measure shows progress toward one outcome, is taken in a known process and has a known owner.
  for (const x of d.measures) [x.outcome, x.process, x.owner].forEach(resolve)
  for (const o of d.outcomes) assert(d.measures.some(x => x.outcome === o.id), o.id + " has no measure")
  // A process breaks into steps, each done by a persona.
  const stepProcess = new Map(d.processes.flatMap(p => (p.steps || []).map(s => [s.id, p])))
  // Each step's title fits its box in the process's swimlane.
  for (const p of d.processes) for (const s of p.steps || []) { const trouble = stepTitleTrouble(s.title); assert(!trouble, s.id + "'s title is too long for its swimlane box: " + trouble) }
  for (const v of d.valueModels) resolve(v.measure)
  if (r) {
    const mapped=r.business.capabilityGroups.flatMap(g=>g.capabilities)
    assert.deepEqual(mapped.sort(),d.capabilities.map(x=>x.id).sort(),"Map each capability once")
    // A core domain's processes all have steps, and every outcome has a result measure.
    for(const p of d.processes)assert(p.steps?.length,p.id+" has no steps")
    for(const o of d.outcomes)assert(d.measures.some(x=>x.outcome===o.id&&x.kind==="result"),o.id+" has no result measure")
    const stepOrder=d.processes.flatMap(p=>p.steps.map(s=>s.id))
    // A step can lead into another domain's step, where its work continues, such as a claim's Board appeal.
    for(const s of d.processes.flatMap(p=>p.steps).filter(s=>s.leadsTo))for(const to of s.leadsTo){
      const target=models.find(x=>x.id.split(".").at(-1)===to.domain)
      assert(target&&target.id!==d.id,s.id+" leads to "+to.domain+", which is not another domain")
      assert(target.processes.some(p=>(p.steps||[]).some(x=>x.id===to.step)),s.id+" leads to "+to.step+", which "+to.domain+" lacks")
    }
    const {entities,focusEntity,relationships}=r.technical
    assert(entities.some(e=>e.key===focusEntity),"Missing initial entity")
    const refs=new Set()
    for(const {child,parent,field} of relationships){
      assert(entities.some(e=>e.key===parent),"Unknown parent")
      assert(entities.find(e=>e.key===child)?.fields.includes(field),"Unknown reference field")
      assert(!refs.has(child+'.'+field),"Ambiguous reference")
      refs.add(child+'.'+field)
    }
    // A requirement supports a step, which gives its process and persona, uses a capability of that process and moves a measure.
    for (const q of r.functional.requirements) {
      resolve(q.step)
      const p = stepProcess.get(q.step)
      assert(p, q.id + " names " + q.step + ", which is not a process step")
      assert(p.capabilities.includes(q.capability), q.id + " uses a capability its process does not")
      assert(resolve(q.measure).id.startsWith("measure."), q.id + " moves " + q.measure + ", which is not a measure")
    }
    const entityKeys=new Set(r.technical.entities.map(x=>x.key))
    assert.equal(entityKeys.size,r.technical.entities.length)
    // Each lifecycle belongs to one entity. Every state is reachable from the initial state,
    // and only final states have no way out.
    const lifeEntities=new Set()
    for(const life of r.functional.lifecycles||[]){
      assert(entityKeys.has(life.entity),"Unknown lifecycle entity "+life.entity)
      assert(!lifeEntities.has(life.entity),"Two lifecycles for "+life.entity)
      lifeEntities.add(life.entity)
      const states=new Map(life.states.map(x=>[x.id,x]))
      assert(states.has(life.initial),"Missing initial state")
      for(const t of life.transitions){
        assert(states.has(t.from)&&states.has(t.to)&&t.from!==t.to,"Invalid transition "+t.id)
        assert(!states.get(t.from).final,"Transition leaves a final state: "+t.id)
        resolve(t.actor)
        if(t.requirement)assert(resolve(t.requirement).entities?.includes(life.entity),t.requirement+" does not cover "+life.entity)
      }
      for(const x of life.states)if(!x.final)assert(life.transitions.some(t=>t.from===x.id),"Dead end at "+x.id)
      const reached=new Set([life.initial])
      for(let grew=true;grew;){
        grew=false
        for(const t of life.transitions)if(reached.has(t.from)&&!reached.has(t.to)){reached.add(t.to);grew=true}
      }
      assert.equal(reached.size,states.size,"Unreachable state in "+life.id)
    }
    // Every measure is a complete KPI with known records.
    for(const o of d.measures){
      assert(o.formula&&o.unit&&o.direction&&o.frequency&&o.records,o.id+" is missing part of its KPI definition")
      for(const key of o.records)assert(r.technical.entities.some(e=>e.key===key),o.id+" reads unknown record "+key)
    }
    // Each requirement responds to exactly one challenge.
    const answered=r.business.challenges.flatMap(c=>c.requirements.map(id=>resolve(id).id))
    assert.deepEqual([...answered].sort(),r.functional.requirements.map(q=>q.id).sort(),"Every requirement must respond to exactly one challenge")
    // A persona catalog is complete or absent: once one persona has goals, every persona has a kind, goals and pain points.
    if(d.personas.some(p=>p.goals))for(const p of d.personas)assert(p.kind&&p.goals&&p.painPoints,p.id+" is missing its kind, goals or pain points")
    // Glossary terms are unique, and a term's record is a known data record.
    const terms=(r.business.domain?.glossary||[]).map(x=>x.term.toLowerCase())
    assert.equal(new Set(terms).size,terms.length,"Duplicate glossary term")
    // The domain background cites the domain's own reading, never a vendor page.
    for(const x of r.business.domain?.background||[])for(const id of x.sources)assert.notEqual(resolve(id).kind,"vendor",id+" is a vendor source in the domain background")
    for(const term of r.business.domain?.glossary||[])if(term.record)assert(r.technical.entities.some(e=>e.key===term.record),term.id+" names unknown record "+term.record)
    for (const req of r.functional.requirements) {
      for(const key of req.entities||[])assert(entityKeys.has(key),"Unknown entity "+key)
      // A requirement cites the law or guidance it rests on, from the domain's own sources, never a vendor page.
      for(const id of req.sources||[])assert.notEqual(resolve(id).kind,"vendor",req.id+" cites "+id+", a vendor source")
    }
    // A capability, an outcome or a measure cites the law or guidance behind it, from the domain's own sources, never a vendor page.
    for(const c of [...d.capabilities,...d.outcomes,...d.measures]){
      for(const id of c.sources||[]){const s=d.sources.find(x=>x.id===id);assert(s&&s.kind!=="vendor",c.id+" cites "+id+", which isn't one of the domain's own law or guidance sources")}
    }
    // A requirement that adopts a shared pattern keeps the pattern's ID, title and capability, opens its rule with
    // the pattern's rule and keeps the pattern's record, if it has one. Its step, measure and statement are the
    // domain's own, and its record may add fields of its own, such as links to the domain's other records.
    for (const q of r.functional.requirements) {
      const owner = [...patterns.values()].find(p => p.requirement.id === q.id)
      if (owner) assert.equal(q.pattern, owner.id, q.id + " must adopt " + owner.id)
      if (!q.pattern) continue
      const p = patterns.get(q.pattern)
      assert(p, q.id + " adopts unknown pattern " + q.pattern)
      assert.equal(q.id, p.requirement.id, q.id + " adopts " + p.id + ", whose requirement is " + p.requirement.id)
      assert.equal(q.title, p.requirement.title, q.id + " changes the title " + p.id + " gives it")
      if (p.capability) assert.equal(q.capability, p.capability, q.id + " must use " + p.capability)
      assert(q.rule.startsWith(p.requirement.rule), q.id + " must open its rule with the rule of " + p.id)
      if (p.record) {
        assert(q.entities?.includes(p.record.key), q.id + " must use the " + p.record.title + " record")
        const e = r.technical.entities.find(x => x.key === p.record.key)
        assert.equal(e.title, p.record.title, p.record.key + " must be titled " + p.record.title)
        for (const f of p.record.fields) assert(e.fields.includes(f), p.record.key + " is missing " + f + ", which " + p.id + " gives it")
      } else assert(q.entities?.length, q.id + " must name the records it reads, because " + p.id + " has none of its own")
      // A pattern's control keeps its ID, title and family in every adopting domain.
      if (p.control) {
        const x = r.technical.controls.find(c => c.id === p.control.id)
        assert(x, q.id + " adopts " + p.id + ", so the domain needs " + p.control.id)
        for (const k of ["title", "family"]) assert.equal(x[k], p.control[k], p.control.id + " must keep the " + k + " " + p.id + " gives it")
      }
    }
    // A pattern for every agent, such as AI assistance: each agent except a public guide carries its requirement, and
    // its control protects each one.
    for (const p of [...patterns.values()].filter(p => p.everyAgent)) {
      const control = r.technical.controls.find(c => c.id === p.control?.id)
      for (const c of r.technical.components.filter(c => c.kind === "agent" && c.job !== "guide")) {
        assert(c.requirements.includes(p.requirement.id), c.id + " is an AI agent, so it carries " + p.requirement.id + " from " + p.id)
        if (p.control) assert(control?.components.includes(c.id), c.id + " is an AI agent, so " + p.control.id + " protects it")
      }
    }
    for (const e of r.technical.entities) {
      const x = sharedRecords.get(e.key)
      if (!x) continue
      assert.equal(e.title, x.title, e.key + " must be titled " + x.title + ", as " + x.id + " gives it")
      for (const f of x.fields) assert(e.fields.includes(f), e.key + " is missing " + f + ", which " + x.id + " gives it")
    }
    // Each screen belongs to an experience component, every experience component has screens, every persona uses a
    // screen and screens support every requirement. An experience component carries out exactly the requirements of
    // its screens, so a reader can go from a screen to the product each implementation uses for it.
    if(r.experience.screens){
      const screens=r.experience.screens,experience=r.technical.components.filter(c=>c.layer==="layer.experience")
      for(const s of screens){
        assert(experience.some(c=>c.id===s.component),s.id+" names "+s.component+", which is not an experience component")
        s.personas.forEach(resolve);s.requirements.forEach(resolve)
        // A part of a screen's layout carries out one of the screen's requirements, and a button opens a screen that
        // one of the same people uses.
        // A layout shows every requirement of its screen somewhere.
        if(s.layout)for(const q of s.requirements)assert(Object.values(s.layout).flat().some(x=>x.requirement===q),s.id+" lays out no part for "+q)
        for(const part of Object.values(s.layout||{}).flat()){
          if(part.requirement)assert(s.requirements.includes(part.requirement),s.id+" lays out "+part.requirement+", which is not one of its requirements")
          // A suggestions part shows an AI agent's suggestions to the person who checks them, each with its basis, and
          // carries out a requirement the agent carries. Only a suggestions part names an agent or gives a basis.
          const suggests=part.ui==="suggestions"
          assert.equal(!!part.agent,suggests,s.id+(suggests?" shows suggestions without naming their agent":" names an agent outside a suggestions part"))
          for(const i of part.items||[])assert.equal(!!i.basis,suggests,s.id+(suggests?" shows a suggestion without its basis":" gives a basis outside a suggestions part"))
          if(suggests){
            const agent=r.technical.components.find(c=>c.id===part.agent)
            assert(agent?.kind==="agent",s.id+" shows suggestions from "+part.agent+", which is not an AI agent")
            assert(s.personas.includes(agent.checkedBy),s.id+" shows "+agent.id+"'s suggestions, but "+agent.checkedBy+", who checks them, doesn't use the screen")
            assert(part.requirement&&agent.requirements.includes(part.requirement),s.id+" shows "+agent.id+"'s suggestions for a requirement the agent doesn't carry")
          }
          for(const p of [...patterns.values()].filter(p=>p.everyAgent))if(part.requirement===p.requirement.id)assert(suggests,s.id+" lays out "+p.requirement.id+" as a "+part.ui+", not as suggestions")
          // A chart draws each item, written "label · number", as a bar, so a value that isn't a plain number would draw as zero.
          if(part.ui==="chart")for(const i of part.items||[])assert(/^[^·]+ · \d+(\.\d+)?$/.test(i),s.id+" charts \""+i+"\", which is not written \"label · number\"")
          for(const to of (part.items||[]).map(x=>x.to).filter(Boolean)){
            const next=screens.find(x=>x.id===to)
            assert(next&&next.personas.some(p=>s.personas.includes(p)),s.id+" opens "+to+", which none of its people use")
          }
        }
      }
      for(const p of d.personas)assert(screens.some(s=>s.personas.includes(p.id)),p.id+" uses no screen")
      for(const q of r.functional.requirements)assert(screens.some(s=>s.requirements.includes(q.id)),q.id+" has no screen")
      for(const c of experience){
        const own=screens.filter(s=>s.component===c.id)
        assert(own.length,c.id+" has no screens")
        assert.deepEqual([...new Set(c.requirements)].sort(),[...new Set(own.flatMap(s=>s.requirements))].sort(),c.id+" must carry out exactly the requirements of its screens")
      }
    }
    const tech=r.technical
    const ids=items=>new Set(items.map(x=>x.id))
    const componentIds=ids(tech.components)
    const layers=ids(tech.layers)
    assert.equal(layers.size,tech.layers.length)
    assert.equal(componentIds.size,tech.components.length)
    for(const layer of layers){
      assert(Object.hasOwn(layerStyles,layer.split('.')[1]))
      assert(tech.components.some(c=>c.layer===layer))
    }
    const endpoints=(from,to)=>assert(componentIds.has(from)&&componentIds.has(to)&&from!==to,'Unknown or repeated component')
    for(const c of tech.components){
      assert(layers.has(c.layer))
      c.requirements.forEach(resolve)
      c.capabilities.forEach(resolve)
      c.entities.forEach(k=>assert(entityKeys.has(k)))
    }
    // A system component is one the agency or another organization already runs. It sits in the systems layer, names
    // its owner, carries no capabilities or requirements, and connects to at least one component the solution builds.
    const kindOf=id=>tech.components.find(c=>c.id===id)?.kind
    const systemOf=id=>["system","service","partner"].includes(kindOf(id))&&kindOf(id)
    // An AI agent is a component in the agents layer. The person who checks everything it suggests does a step that one
    // of its requirements helps with, and is on staff unless the agent guides the public, who decide for themselves.
    // Each of its tools reaches another component the solution has.
    const kindsIn={"layer.systems":["system","service","partner"],"layer.agents":["agent"]}
    const stepPersona=id=>d.processes.flatMap(p=>p.steps).find(s=>s.id===r.functional.requirements.find(q=>q.id===id)?.step)?.persona
    for(const c of tech.components){
      const allowed=kindsIn[c.layer]
      assert.equal(!!c.kind,!!allowed,c.id+(allowed?" is in "+c.layer+", so it needs a kind":" has a kind, so it belongs in the systems or agents layer"))
      if(allowed)assert(allowed.includes(c.kind),c.id+" is a "+c.kind+", which doesn't belong in "+c.layer)
      const agent=c.kind==="agent"
      for(const k of ["job","checkedBy","limits","tools","skills","knowledge"])assert.equal(k in c,agent,c.id+(agent?" is an AI agent, so it needs "+k:" has "+k+", which only an AI agent has"))
      // An agent whose use OMB presumes is high-impact cites the guidance that says so.
      if(c.highImpact){
        assert(agent,c.id+" is marked high-impact, which only an AI agent is")
        assert.equal(d.sources.find(s=>s.id===c.highImpact.source)?.kind,"guidance",c.id+" must cite guidance for its high-impact mark")
      }
      if(agent){
        const checker=d.personas.find(p=>p.id===c.checkedBy)
        assert(checker&&(c.job==="guide"||checker.kind==="staff"),c.id+" must be checked by a persona on staff")
        assert(c.requirements.some(q=>stepPersona(q)===c.checkedBy),c.id+" is checked by "+c.checkedBy+", who does no step its requirements help with")
        for(const t of c.tools)assert(componentIds.has(t.component)&&t.component!==c.id&&kindOf(t.component)!=="agent",c.id+"'s tool "+t.title+" must reach another component that isn't an agent")
        for(const k of c.knowledge)if(k.source)assert(d.sources.some(s=>s.id===k.source),c.id+" cites unknown "+k.source)
      }
      const system=c.layer==="layer.systems"
      assert.equal(!!c.owner,system,c.id+(system?" needs an owner":" has an owner, which only a system component has"))
      if(system){
        assert.equal(c.capabilities.length+c.requirements.length,0,c.id+" is a system component, so it carries no capabilities or requirements")
        assert(tech.integrations.some(x=>x.fromComponent===c.id||x.toComponent===c.id),c.id+" connects to no component")
      }else assert(c.capabilities.length&&c.requirements.length&&c.entities.length,c.id+" needs a capability, a requirement and a record")
      const x=sharedSystems.get(c.id)
      if(x)for(const k of ["title","kind","owner","description"])assert.equal(c[k],x[k],c.id+" must keep the "+k+" that data/shared.json gives it")
    }
    for(const x of tech.integrations)assert(!(systemOf(x.fromComponent)&&systemOf(x.toComponent)),x.id+" joins two system components")
    for(const req of r.functional.requirements)assert(tech.components.some(c=>c.requirements.includes(req.id)))
    for(const key of entityKeys)assert(tech.components.some(c=>c.entities.includes(key)))
    for(const x of tech.integrations)endpoints(x.fromComponent,x.toComponent)
    // Once one control has an ID, every control is complete.
    if(tech.controls.some(x=>x.id))for(const x of tech.controls){
      assert(x.id&&x.family&&x.threat&&x.components&&x.check,"Control "+x.title+" needs an ID, family, threat, components and check")
      x.components.forEach(id=>assert(componentIds.has(id),x.id+" names unknown component "+id))
    }
    // The physical architecture of an implementation: its nodes, the zone each runs in, and the connections between
    // them. Each component runs on one node, and every integration between components on different nodes crosses
    // exactly one connection. A node in the public zone reaches only the implementation's own hosting, and Login.gov,
    // where a site sends people to sign in.
    function deployment(x){
      assert(x.nodes&&x.hosting&&x.zones&&x.connections,x.id+" needs hosting, zones, nodes and connections")
      assert.equal(ids(x.zones).size,x.zones.length,x.id+" repeats a zone")
      assert.equal(ids(x.nodes).size,x.nodes.length,x.id+" repeats a node")
      const node=id=>x.nodes.find(n=>n.id===id),zoneOf=id=>node(id).zone,on=c=>x.bindings.find(b=>b.component===c).node
      for(const b of x.bindings)assert(node(b.node),x.id+" puts "+b.component+" on no node of its own")
      for(const n of x.nodes){
        assert(x.zones.some(z=>z.id===n.zone),n.id+" is in "+n.zone+", which "+x.id+" doesn't label")
        assert(x.bindings.some(b=>b.node===n.id),n.id+" runs no component")
        assert(x.connections.some(c=>c.between.includes(n.id)),n.id+" connects to no node")
      }
      for(const z of x.zones)assert(x.nodes.some(n=>n.zone===z.id),x.id+" labels the "+z.id+" zone but puts no node in it")
      const pairs=new Set()
      for(const c of x.connections){
        const [a,b2]=c.between
        assert(node(a)&&node(b2)&&a!==b2,x.id+" connects "+c.between.join(" and ")+", which are not two of its nodes")
        const pair=[a,b2].sort().join(" ")
        assert(!pairs.has(pair),x.id+" connects "+pair+" twice")
        pairs.add(pair)
        const signIn=x.bindings.some(y=>y.component==="component.login"&&(y.node===a||y.node===b2))
        for(const z of [zoneOf(a),zoneOf(b2)])if(z==="public"&&!signIn)assert([zoneOf(a),zoneOf(b2)].filter(y=>y==="cloud").length===1,x.id+" connects the public zone to "+[zoneOf(a),zoneOf(b2)].find(y=>y!=="public")+", not to its own hosting")
        for(const id of c.integrations){
          const i=tech.integrations.find(y=>y.id===id)
          assert(i,x.id+" carries unknown "+id)
          assert.deepEqual([on(i.fromComponent),on(i.toComponent)].sort(),[a,b2].sort(),x.id+" carries "+id+" between nodes its components don't run on")
        }
      }
      for(const i of tech.integrations)if(on(i.fromComponent)!==on(i.toComponent))
        assert.equal(x.connections.filter(c=>c.integrations.includes(i.id)).length,1,x.id+" must carry "+i.id+" over exactly one connection")
    }
    // An implementation builds every component exactly once, with a product documented in the domain's sources.
    // A vendor can have several implementations, so the IDs, not the vendors, are unique.
    const impls=tech.implementations||[]
    assert.equal(ids(impls).size,impls.length,d.id+" repeats an implementation ID")
    for(const x of impls){
      for(const c of tech.components)assert.equal(x.bindings.filter(b=>b.component===c.id).length,1,x.id+" must build "+c.id+" exactly once")
      assert.equal(x.bindings.length,tech.components.length,x.id+" binds an unknown component")
      // A system component can be kept as it is, with no product to cite, and a government-wide service always is.
      for(const b of x.bindings){
        const kind=systemOf(b.component)
        if(kind==="service")assert(b.existing,x.id+" must keep the service "+b.component+" as it is")
        if(b.existing)assert(kind&&!b.source&&kind!=="agent",x.id+" keeps "+b.component+" as existing, which only a system component without a source can be")
        else assert.equal(d.sources.find(s=>s.id===b.source)?.kind,"vendor",x.id+" cites "+b.source+", which is not product documentation")
      }
      deployment(x)
    }
    // A core domain has at least one benefit calculation. Each one has the inputs its operation needs, in order,
    // compares the same thing before and after, and gives each share as a fraction from 0 to 1.
    assert(d.valueModels.length,d.id+" has no benefit calculation")
    const operands={time_saved:["baseline","future","volume","adoption"],rework_avoided:["volume","baseline","future","fix"]}
    for(const v of d.valueModels){
      assert.deepEqual(v.inputs.map(i=>i.key),operands[v.operation],v.id+" needs the inputs "+operands[v.operation].join(", "))
      const input=key=>v.inputs.find(i=>i.key===key)
      assert.equal(input("baseline").unit,input("future").unit,v.id+" compares different units")
      for(const i of v.inputs)if(i.unit==="fraction from 0 to 1")assert(i.example<=1,v.id+" "+i.key+" is a share above 1")
      // A calculation of an agent's saved time moves a measure of a process the agent's own requirements help with.
      const comps=d.referenceModels.technical.components,reqs=d.referenceModels.functional.requirements
      const processOf=step=>d.processes.find(p=>(p.steps||[]).some(x=>x.id===step))?.id
      if(v.agent){
        const a=comps.find(c=>c.id===v.agent)
        assert.equal(a?.kind,"agent",v.id+" counts the time "+v.agent+" saves, which isn't an AI agent")
        const own=a.requirements.filter(id=>![...patterns.values()].some(p=>p.everyAgent&&p.requirement.id===id)).map(id=>processOf(reqs.find(q=>q.id===id)?.step))
        assert(own.includes(d.measures.find(m=>m.id===v.measure).process),v.id+" moves "+v.measure+", which isn't a measure of a process "+v.agent+" works in")
      }
    }
    // Every AI agent except a public guide has a calculation of the staff time it saves.
    for(const a of d.referenceModels.technical.components.filter(c=>c.kind==="agent"))assert.equal(d.valueModels.filter(v=>v.agent===a.id).length,a.job==="guide"?0:1,a.id+(a.job==="guide"?" is a public guide, which saves the public's time, not staff time":" needs one benefit calculation of the staff time it saves"))
  }
  for (const e of d.sources) {
    assert.equal(new URL(e.url).protocol,"https:")
    assert.equal(new Date(e.checked).toISOString().slice(0,10),e.checked)
  }
}
models.forEach(check)
assert.equal(new Set(models.map(m => m.id)).size, models.length)
assert.equal(new Set(models.map(m => m.release)).size, 1)
const shared = new Map()
for (const c of models.flatMap(m => m.capabilities)) {
  // Copies agree on the title and description. Each domain writes its own scope and cites its own sources.
  const def = { id: c.id, title: c.title, description: c.description }
  if (shared.has(c.id)) assert.deepEqual(def, shared.get(c.id), "Shared capability differs across domains")
  shared.set(c.id, def)
}
for (const p of patterns.values()) assert(models.some(m => m.referenceModels?.functional.requirements.some(q => q.pattern === p.id)), p.id + " is adopted by no domain")
// A pattern's home domain does the work for the agency as a whole, so it must adopt the pattern itself.
for (const p of patterns.values()) if (p.home) assert(models.some(m => m.id.split(".").at(-1) === p.home && m.referenceModels?.functional.requirements.some(q => q.pattern === p.id)), p.id + " names " + p.home + " as its home, which doesn't adopt it")
for (const x of sharedSystems.values()) assert(models.filter(m => m.referenceModels?.technical.components.some(c => c.id === x.id)).length > 1, x.id + " is held by fewer than two domains")
for (const x of sharedRecords.values()) assert(models.filter(m => m.referenceModels?.technical.entities.some(e => e.key === x.key)).length > 1, x.id + " is held by fewer than two domains")
assert.equal(library.formatVersion, models[0].formatVersion, "shared.json has a different format version")
let rejections=0
// Each corruption breaks one rule in a copy of a published domain, and the check must reject it.
const budget = models.find(m => m.id === "us.federal.budget")
for (const [i, corrupt] of [
  d => d.referenceModels.functional.requirements[0].step = "step.missing",
  d => d.referenceModels.functional.requirements[0].measure = d.outcomes[0].id,
  d => d.referenceModels.functional.requirements[0].capability = d.capabilities.find(c => !d.processes.some(p => p.steps.some(s => s.id === d.referenceModels.functional.requirements[0].step) && p.capabilities.includes(c.id))).id,
  d => d.processes[1].steps[0].persona = "role.missing",
  d => d.processes[0].steps[0].title = "Set the accommodation",
  d => d.processes[0].steps[0].title = "Set the priorities for the agency’s next budget year",
  d => d.processes[0].steps[0].leadsTo = [{ domain: "appeals", step: "step.missing" }],
  d => d.processes[0].steps[0].leadsTo = [{ domain: d.id.split(".").at(-1), step: d.processes[1].steps[0].id }],
  d => d.measures.find(x => x.kind === "result").kind = "driver",
  d => d.capabilities[0].sources = [d.sources.find(s => s.kind === "vendor").id],
  d => d.capabilities[0].sources = ["source.missing"],
  d => d.outcomes[0].sources = [d.sources.find(s => s.kind === "vendor").id],
  d => d.measures[0].sources = ["source.missing"],
  d => d.measures.forEach(x => { if (x.outcome === d.outcomes[1].id) x.outcome = d.outcomes[0].id }),
  d => { d.processes[0].steps = [] },
  d => d.referenceModels.technical.components[0].layer = "layer.missing",
  d => d.referenceModels.technical.components[0].entities.push("badId"),
  d => d.referenceModels.technical.integrations[0].toComponent = "component.missing",
  d => d.referenceModels.technical.implementations[0].bindings.pop(),
  d => { const b = d.referenceModels.technical.implementations[0].bindings; b[1].component = b[0].component },
  d => d.referenceModels.technical.implementations[0].bindings[0].source = d.sources.find(s => s.kind !== "vendor").id,
  d => d.referenceModels.technical.implementations.push({ ...d.referenceModels.technical.implementations[0] }),
  d => d.valueModels[0].inputs.find(i => i.key === "adoption").example = 3,
  d => d.valueModels[1].inputs.reverse(),
  d => d.valueModels = [],
  d => d.processes[0].capabilities.push("cap.missing"),
  d => d.processes[0].agencyNotes = "private",
  d => d.personas[1].id = d.personas[0].id,
  d => d.valueModels[0].inputs[0].unit = "days",
  d => d.processes[1].personas = [d.personas[0].id],
  d => d.measures[0].process = "process.unknown",
  d => d.measures[0].outcome = "outcome.unknown",
  d => d.referenceModels.functional.lifecycles[0].transitions[0].actor = "role.missing",
  // Budget's Position record keeps the shared record's title and fields.
  d => { const e = d.referenceModels.technical.entities.find(x => x.key === "positionId"); e.fields = e.fields.filter(f => f !== "positionNumber") },
  d => d.referenceModels.technical.entities.find(x => x.key === "positionId").title = "Funded position",
  // Budget's system components keep their shared parts and their own rules.
  d => d.referenceModels.technical.components.find(c => c.id === "component.payroll").owner = "The budget office",
  d => d.referenceModels.technical.components.find(c => c.id === "component.finance").requirements.push(d.referenceModels.functional.requirements[0].id),
  d => { delete d.referenceModels.technical.components.find(c => c.id === "component.finance").kind },
  d => d.referenceModels.technical.components.find(c => c.layer === "layer.services").kind = "system",
  d => { const t = d.referenceModels.technical; t.integrations = t.integrations.filter(x => x.fromComponent !== "component.finance" && x.toComponent !== "component.finance") },
  d => d.referenceModels.technical.integrations.push({ id: "integration.loop", fromComponent: "component.payroll", toComponent: "component.finance", exchange: "Pay goes to the ledger." }),
  d => { const b = d.referenceModels.technical.implementations[0].bindings.find(x => x.component === "component.ledger"); b.existing = true; delete b.source },
  d => { const b = d.referenceModels.technical.implementations[0].bindings.find(x => x.component === "component.finance"); delete b.existing }
].entries()) {
  const copy = structuredClone(budget)
  corrupt(copy)
  assert.throws(() => check(copy), assert.AssertionError, "Budget corruption " + i + " passed: " + corrupt)
  rejections++
}
// Position management describes where each implementation runs, and every rule about it rejects a break.
const positions = models.find(m => m.id === "us.federal.positions")
const pp = d => d.referenceModels.technical.implementations[0]
for (const [i, corrupt] of [
  d => { delete pp(d).bindings[0].node },
  d => pp(d).bindings[0].node = "node.missing",
  d => pp(d).nodes.push({ id: "node.spare", title: "Spare", zone: "cloud" }),
  d => pp(d).nodes.find(n => n.zone === "agency").zone = "partner",
  d => pp(d).zones.push({ id: "partner", title: "Partners" }),
  d => pp(d).connections.find(c => c.integrations.length).integrations.pop(),
  d => pp(d).connections.find(c => !c.integrations.length).integrations.push(d.referenceModels.technical.integrations[0].id),
  d => pp(d).connections.push({ ...pp(d).connections[0] }),
  d => pp(d).connections.push({ between: [pp(d).nodes.find(n => n.zone === "public").id, pp(d).nodes.find(n => n.zone === "agency").id], method: "Direct", integrations: [] }),
  d => { delete d.referenceModels.technical.implementations[1].nodes },
  d => { delete pp(d).hosting }
].entries()) {
  const copy = structuredClone(positions)
  corrupt(copy)
  assert.throws(() => check(copy), assert.AssertionError, "Positions corruption " + i + " passed: " + corrupt)
  rejections++
}
const appeals = models.find(m => m.id === "us.federal.appeals")
const agentOf = d => d.referenceModels.technical.components.find(c => c.kind === "agent")
const reader = d => Object.values(d.referenceModels.experience.screens.find(s => s.id === "screen.reader").layout).flat().find(x => x.ui === "suggestions")
const letters = d => d.referenceModels.functional.requirements.find(q => q.id === "req.correspond")
for (const [i, corrupt] of [
  d => d.referenceModels.business.capabilityGroups[0].capabilities.pop(),
  d => d.referenceModels.business.capabilityGroups[1].capabilities.push('cap.intake'),
  d => d.referenceModels.technical.focusEntity="unknownId",
  d => d.referenceModels.technical.relationships[0].field="bogus",
  d => d.referenceModels.technical.relationships[0].parent="bogus",
  d => d.referenceModels.technical.relationships.push({...d.referenceModels.technical.relationships[0],parent:"taskId"}),
  d => d.referenceModels.functional.requirements[0].entities.push('missingId'),
  d => d.referenceModels.functional.lifecycles[0].transitions.shift(),
  d => delete d.referenceModels.functional.lifecycles[0].states.at(-1).final,
  d => d.referenceModels.functional.lifecycles[0].transitions.push({...d.referenceModels.functional.lifecycles[0].transitions[0], id: "move.appeal.extra", from: "state.appeal.closed"}),
  d => d.referenceModels.functional.lifecycles[0].transitions[0].requirement = "req.index",
  d => d.referenceModels.functional.lifecycles[0].transitions[0].to = "state.appeal.missing",
  d => d.referenceModels.functional.lifecycles[0].entity = "missingId",
  d => d.referenceModels.functional.lifecycles[0].initial = "state.missing",
  d => d.referenceModels.business.domain.glossary[0].record = "missingId",
  d => d.referenceModels.business.domain.background[0].sources = ["source.missing"],
  d => d.referenceModels.business.domain.background[0].sources = ["source.apps"],
  d => d.referenceModels.functional.requirements[0].sources = ["source.missing"],
  d => d.referenceModels.functional.requirements[0].sources = ["source.apps"],
  d => d.referenceModels.functional.requirements[0].sources = [],
  d => d.referenceModels.business.domain.glossary.push({...d.referenceModels.business.domain.glossary[0], id: "term.copy"}),
  d => { delete d.personas[1].painPoints },
  d => d.referenceModels.business.challenges[0].requirements.push(d.referenceModels.business.challenges[1].requirements[0]),
  d => d.referenceModels.business.challenges[0].requirements.shift(),
  d => { delete d.measures[2].frequency },
  d => d.measures[0].records.push("missingId"),
  d => d.referenceModels.experience.screens.forEach(s => s.requirements = s.requirements.filter(q => q !== "req.match")),
  d => d.referenceModels.experience.screens[0].personas.push("role.missing"),
  d => d.referenceModels.experience.screens.find(s => s.layout).layout.main[0].requirement = "req.draft",
  d => Object.values(d.referenceModels.experience.screens.find(s => s.id === "screen.workload").layout).flat().find(x => x.ui === "chart").items.push("Clerks · 1,200"),
  d => d.referenceModels.experience.screens.find(s => s.layout).layout.main.push({ ui: "buttons", items: [{ label: "Draft", to: "screen.draft" }] }),
  d => { const s = d.referenceModels.experience.screens.find(s => s.layout && s.requirements.length); for (const r of Object.values(s.layout)) for (const x of r) delete x.requirement },
  d => d.referenceModels.experience.screens[0].component = "component.docket",
  d => d.referenceModels.experience.screens.forEach(s => { if (s.component === "component.public") s.component = "component.panel" }),
  d => d.referenceModels.technical.components.find(c => c.id === "component.portal").requirements.push("req.draft"),
  // An AI agent sits in the agents layer, is checked by staff who do its work, never stays as an existing system,
  // and reaches only real components through its tools.
  d => agentOf(d).checkedBy = "role.appellant",
  d => agentOf(d).checkedBy = "role.publisher",
  d => agentOf(d).layer = "layer.services",
  d => { delete agentOf(d).limits },
  d => d.referenceModels.technical.components.find(c => c.id === "component.docket").job = "intake",
  d => agentOf(d).tools[0].component = agentOf(d).id,
  d => agentOf(d).tools[0].component = "component.missing",
  d => agentOf(d).knowledge[0].source = "source.missing",
  d => { const b = d.referenceModels.technical.implementations[0].bindings.find(x => x.component === agentOf(d).id); b.existing = true; delete b.source },
  // An agent's calculation names an agent and moves a measure of its own process, and every agent but a guide has one.
  d => d.valueModels.find(v => v.agent).agent = "component.docket",
  d => d.valueModels.find(v => v.id === "value.researchagent").measure = "measure.reasons",
  d => d.valueModels = d.valueModels.filter(v => v.id !== "value.draftagent"),
  // Only an agent is marked high-impact, and the mark cites guidance.
  d => d.referenceModels.technical.components.find(c => c.id === "component.docket").highImpact = { category: "benefits", reason: "It holds the appeal.", source: "source.m-25-21" },
  d => d.referenceModels.technical.components.find(c => c.highImpact).highImpact.source = "source.apps",
  // A screen shows an agent's suggestions to the person who checks them, each with its basis.
  d => reader(d).agent = "component.review",
  d => reader(d).agent = "component.intakeagent",
  d => { delete reader(d).items[0].basis },
  d => reader(d).ui = "list",
  d => { delete reader(d).agent },
  // Every agent keeps people in charge of its suggestions, under the shared control.
  d => { const c = agentOf(d); c.requirements = c.requirements.filter(q => q !== "req.assist") },
  d => { const x = d.referenceModels.technical.controls.find(c => c.id === "control.oversight"); x.components = x.components.filter(id => id !== agentOf(d).id) },
  d => d.referenceModels.technical.controls.find(c => c.id === "control.oversight").title = "Human review",
  d => d.referenceModels.technical.controls.find(c => c.id === "control.oversight").family = "audit",
  d => { const t = d.referenceModels.technical; t.controls = t.controls.filter(c => c.id !== "control.oversight") },
  d => d.referenceModels.technical.entities.find(e => e.key === "suggestionId").fields = d.referenceModels.technical.entities.find(e => e.key === "suggestionId").fields.filter(f => f !== "agentVersion"),
  d => d.referenceModels.functional.requirements.find(q => q.id === "req.assist").title = "Keep people in charge",
  d => d.referenceModels.experience.screens.forEach(s => s.personas = s.personas.filter(p => p !== "role.support").length ? s.personas.filter(p => p !== "role.support") : ["role.clerk"]),
  d => delete d.referenceModels.technical.controls[0].check,
  d => d.referenceModels.technical.controls[0].components.push("component.missing"),
  // The letters requirement adopts the shared pattern and can't drift from it.
  d => { delete letters(d).pattern },
  d => letters(d).title = "Send letters",
  d => letters(d).rule = "A letter about a case goes to every party.",
  d => letters(d).capability = "cap.docket",
  d => letters(d).pattern = "pattern.missing",
  d => { const e = d.referenceModels.technical.entities.find(x => x.key === "messageId"); e.fields = e.fields.filter(f => f !== "template") },
  d => { const e = d.referenceModels.technical.entities.find(x => x.key === "feeId"); e.fields = e.fields.filter(f => f !== "status") },
  // A shared record keeps its title and fields in every domain.
  d => { d.referenceModels.technical.entities.find(x => x.key === "balanceEntryId").title = "Fee entry" },
  d => { const e = d.referenceModels.technical.entities.find(x => x.key === "waiverId"); e.fields = e.fields.filter(f => f !== "amountWaived") },
  d => d.referenceModels.functional.requirements.find(q => q.id === "req.conflict").rule = "A replacement must pass the same checks.",
  d => d.referenceModels.functional.requirements.find(q => q.id === "req.release").capability = "cap.records",
  d => { const e = d.referenceModels.technical.entities.find(x => x.key === "taskId"); e.fields = e.fields.filter(f => f !== "remindedAt") },
  d => { delete d.referenceModels.functional.requirements.find(q => q.id === "req.task").pattern },
  d => d.referenceModels.functional.requirements.find(q => q.id === "req.send").pattern = "pattern.letters",
  // The caseload has no record of its own, so each copy names the domain's records it reads.
  d => { delete d.referenceModels.functional.requirements.find(q => q.id === "req.caseload").entities },
  d => d.referenceModels.functional.requirements.find(q => q.id === "req.caseload").rule = "Count each active task once at the cutoff."
].entries()) {
  const copy = structuredClone(appeals)
  corrupt(copy)
  assert.throws(() => check(copy), assert.AssertionError, "Appeals corruption " + i + " passed: " + corrupt)
  rejections++
}
// A domain is a core domain with all four reference models, or an overview without them. A core domain
// has no two lifecycles for the same record, and describes its systems as components, not in `architecture`.
for (const corrupt of [
  d => { delete d.referenceModels },
  d => { d.level = "overview" },
  d => d.referenceModels.functional.lifecycles.push({ ...d.referenceModels.functional.lifecycles[0], id: "life.second" }),
  d => { d.architecture = [{ title: "Portal", description: "A duplicate of the components." }] }
]) {
  const copy = structuredClone(models.find(m => m.id === "us.federal.appeals"))
  corrupt(copy)
  assert.throws(() => check(copy), assert.AssertionError, "Domain corruption passed: " + corrupt)
  rejections++
}
const diagramViews=m=>{
  const name=m.id.split('.').at(-1),r=m.referenceModels
  return [
    ...['capabilities','trace','relationships'].map(kind=>[kind,kind,undefined,'diagrams/'+kind+'.'+name+'.svg']),
    ...m.processes.map(p=>['swimlanes.'+p.id,'swimlanes',p.id,'diagrams/swimlanes.'+p.id.replace('process.','')+'.'+name+'.svg']),
    ...(r.functional.lifecycles||[]).map(x=>[x.id,'lifecycles',x.id,'diagrams/'+x.id+'.'+name+'.svg']),
    ...m.outcomes.map(x=>['drivers.'+x.id,'drivers',x.id,'diagrams/drivers.'+x.id.replace('outcome.','')+'.'+name+'.svg'])
  ]
}
const diagramFiles=m=>Object.fromEntries(diagramViews(m).map(([key,,,path])=>[key,path]))
const catalog = {
  formatVersion:models[0].formatVersion, release:models[0].release, schema:"reference.schema.json",
  shared:{href:"shared.json",schema:"shared.schema.json",patterns:library.patterns.map(p=>p.id),records:(library.records||[]).map(x=>x.id),components:(library.components||[]).map(x=>x.id)},
  domains:models.map((m,i) => {const {id,title,topic,summary,level,referenceModels}=m;return {id,title,topic,summary,href:paths[i],level,
    ...(referenceModels?{diagrams:diagramFiles(m),architecture:referenceModels.technical.id}:{}),sections:Object.keys(referenceModels ?? {})}})
}
// The About page's diagram and definitions say how the kinds of record link. Those links must be
// exactly the references the core domains make, so the page can't drift from the data.
{
  const kindOfId = id => recordKinds.find(k => id.startsWith(k.prefix))?.kind
  const seen = new Set()
  for (const d of models.filter(m => m.referenceModels)) {
    const ids = new Set(), keys = new Set(d.referenceModels.technical.entities.map(e => e.key))
    const walk = v => { if (Array.isArray(v)) v.forEach(walk); else if (v && typeof v === "object") { if (typeof v.id === "string") ids.add(v.id); Object.values(v).forEach(walk) } }
    walk(d)
    // A reference belongs to the nearest record with a kind. A data record is named by its key.
    // A record with a kind inside another, such as a step inside its process, is part of it.
    const scan = (v, owner, field) => {
      if (Array.isArray(v)) v.forEach(x => scan(x, owner, field))
      else if (v && typeof v === "object") {
        const own = typeof v.id === "string" && kindOfId(v.id) ? v.id : owner
        if (own !== owner && owner) seen.add(kindOfId(own) + " " + kindOfId(owner))
        // A step's leadsTo names a step in another domain, which may share an ID with one in this domain.
        for (const [k, x] of Object.entries(v)) if (k !== "id" && k !== "leadsTo") scan(x, own, own === owner ? field + "." + k : k)
      }
      else if (typeof v === "string" && owner && v !== owner) {
        const target = ids.has(v) ? kindOfId(v) : keys.has(v) && /entit|record/.test(field) ? "record" : undefined
        if (target) seen.add(kindOfId(owner) + " " + target)
      }
    }
    scan(d, null, "")
  }
  const declared = new Set(recordKinds.flatMap(k => k.links.map(l => k.kind + " " + l[0])))
  for (const link of seen) assert(declared.has(link), "The data links " + link + ", but site/kinds.mjs doesn't say how")
  for (const link of declared) assert(seen.has(link), "site/kinds.mjs links " + link + ", but no core domain does")
  for (const k of recordKinds) assert(k.noun && k.definition, k.kind + " needs a noun and a definition")
  // Each main link joins two placed boxes, no two boxes share a place, and no line passes behind a third box.
  const { box: [w, h], x, y } = kindLayout, placed = recordKinds.filter(k => k.at)
  assert.equal(new Set(placed.map(k => k.at.join())).size, placed.length, "Two kinds share a place in the diagram")
  const center = id => { const k = placed.find(k => k.kind === id); assert(k, id + " has a main link but no place in the diagram"); return [x(k.at[0]), y(k.at[1])] }
  for (const [a, b] of mainLinks()) {
    const [x1, y1] = center(a), [x2, y2] = center(b)
    for (const k of placed.filter(k => k.kind !== a && k.kind !== b)) {
      const [cx, cy] = center(k.kind)
      for (let t = 0; t <= 1; t += 0.01) { const px = x1 + (x2 - x1) * t, py = y1 + (y2 - y1) * t; assert(Math.abs(px - cx) > w / 2 + 4 || Math.abs(py - cy) > h / 2 + 4, "The line from " + a + " to " + b + " passes behind " + k.kind) }
    }
  }
}
// Every deployment diagram can be read: no line passes behind a node, no two lines run along each other, and no
// connection's number covers another's.
for (const m of models) for (const x of m.referenceModels?.technical?.implementations || []) {
  const svg = deploymentSVG(m, x), at = x.id + " in " + m.id
  const boxes = [...svg.matchAll(/<rect x="([\d.]+)" y="([\d.]+)" width="([\d.]+)" height="([\d.]+)" rx="9"/g)].map(a => a.slice(1).map(Number))
  const segs = [...svg.matchAll(/<path d="M([^"]+)"/g)].flatMap((a, i) => {
    const p = a[1].split("L").map(q => q.split(" ").map(Number))
    return p.slice(1).map((q, k) => ({ i: i + 1, a: p[k], b: q }))
  })
  const span = s => [Math.min(s.a[0], s.b[0]), Math.max(s.a[0], s.b[0]), Math.min(s.a[1], s.b[1]), Math.max(s.a[1], s.b[1])]
  for (const s of segs) for (const [bx, by, bw, bh] of boxes) {
    const [x1, x2, y1, y2] = span(s)
    assert(!(x2 > bx + 1 && x1 < bx + bw - 1 && y2 > by + 1 && y1 < by + bh - 1), "The deployment of " + at + " draws line " + s.i + " behind a node")
  }
  for (const s of segs) for (const o of segs) if (s.i < o.i) {
    const [sx1, sx2, sy1, sy2] = span(s), [ox1, ox2, oy1, oy2] = span(o)
    if (sx1 === sx2 && ox1 === ox2 && Math.abs(sx1 - ox1) < 6) assert(Math.min(sy2, oy2) - Math.max(sy1, oy1) <= 2, "The deployment of " + at + " runs lines " + s.i + " and " + o.i + " along each other")
    if (sy1 === sy2 && oy1 === oy2 && Math.abs(sy1 - oy1) < 6) assert(Math.min(sx2, ox2) - Math.max(sx1, ox1) <= 2, "The deployment of " + at + " runs lines " + s.i + " and " + o.i + " along each other")
  }
  const numbers = [...svg.matchAll(/<circle cx="([\d.]+)" cy="([\d.]+)" r="10"/g)].map(a => [+a[1], +a[2]])
  numbers.forEach((p, i) => numbers.slice(i + 1).forEach(q => assert(Math.hypot(p[0] - q[0], p[1] - q[1]) >= 22, "The deployment of " + at + " puts two connection numbers in one place")))
}
// Every trace map, on the Capabilities page's Tree tab, can be read: no two tiles in a column overlap, and every line joins two tiles in neighboring columns.
for (const m of models.filter(x => x.referenceModels)) {
  const svg = librarySVG(diagramContext(m, "trace"))
  const tiles = [...svg.matchAll(/<rect x="([\d.]+)" y="([\d.]+)" width="([\d.]+)" height="([\d.]+)" rx="8"/g)].map(a => a.slice(1).map(Number))
  for (const [i, [x, y, , h]] of tiles.entries()) for (const [x2, y2, , h2] of tiles.slice(i + 1)) assert(x !== x2 || y + h <= y2 || y2 + h2 <= y, "The trace map of " + m.id + " overlaps two tiles")
  const at = (x, y) => tiles.some(([tx, ty, tw, th]) => (tx === x || tx + tw === x) && ty < y && y < ty + th)
  for (const [, x1, y1, x2, y2] of svg.matchAll(/<path d="M([\d.]+) ([\d.]+)C[\d. ]+ ([\d.]+) ([\d.]+)" stroke="#cfdddf"/g)) assert(at(+x1, +y1) && at(+x2, +y2) && +x2 - +x1 <= 160, "The trace map of " + m.id + " draws a line that doesn't join two tiles in neighboring columns")
  assert(svg.includes('stroke="#cfdddf"'), "The trace map of " + m.id + " draws no lines")
}
rmSync(out, { recursive: true, force: true })
// SVG files are also available outside the viewer for reuse in documents.
// The catalog gives their paths relative to itself, so they sit beside it in data/.
for(const m of models.filter(x=>x.referenceModels)){
  for(const [,kind,focus,path] of diagramViews(m)) save("data/"+path,librarySVG(diagramContext(m,kind,focus)))
  save("data/diagrams/"+m.referenceModels.technical.id+".svg",architectureSVG(m))
}
const page = read("site/index.template.html")
  .replace("/* site styles */", () => read("site/site.css"))
  .replace("/* reference styles */", () => read("site/models.css") + "\n" + kindStyles())
  .replace("/* reference viewer */", () => ["kinds.mjs","models.js","navigation.js","architecture-svg.mjs","deployment-svg.mjs","architecture.js","visuals.mjs","visual-viewer.js","requirements.js","business.js","value.js","technical.js","experience.js","inspector.js","home.js"]
    .filter(name => existsSync(file("site/"+name))).map(name => read("site/"+name).replace(/^export /gm,"")).join("\n"))
assert(page.includes("<!-- domain pages -->"))
const marker = /(<script type="application\/json" id="library">)[\s\S]*?(<\/script>)/
assert(marker.test(page))
save("index.html", page.replace("<!-- domain pages -->", () => noscriptList(models)).replace(marker, (_, start, end) => start + JSON.stringify({catalog,models,patterns:library.patterns,sharedRecords:library.records||[]}).replaceAll("<", "\\u003c") + end))
// GitHub serves the 404 page at whatever address was missing, so its link home is the library's full path, not a relative one.
const notFound = read("site/404.html")
assert(notFound.includes("<!-- library path -->"))
save("404.html", notFound.replace("<!-- library path -->", () => new URL(siteUrl).pathname))
// A static page for each domain, which search engines can index, and a sitemap that lists them.
models.forEach((m, i) => save(slugOf(m) + "/index.html", domainPage(m, paths[i], siteUrl)))
save("sitemap.xml", sitemap(models, siteUrl))
// A search engine reads robots.txt only at the root of a host, which is where the library is published.
save("robots.txt", "User-agent: *\nAllow: /\n\nSitemap: " + siteUrl + "sitemap.xml\n")
save("data/catalog.json", JSON.stringify(catalog,null,2)+"\n")
for (const name of ["reference.schema.json", "shared.json", "shared.schema.json", ...paths]) save("data/"+name, read("data/"+name))
cpSync(file("site/assets/"), new URL("assets/", out), { recursive: true })
// GitHub Pages would otherwise run the files through Jekyll.
save(".nojekyll", "")
console.log(models.length+" models, "+shared.size+" shared capabilities, "+patterns.size+" shared pattern"+(patterns.size===1?"":"s")+", "+sharedRecords.size+" shared record"+(sharedRecords.size===1?"":"s")+", "+sharedSystems.size+" shared system"+(sharedSystems.size===1?"":"s")+", "+rejections+" rejection tests, catalog and site built in "+out.pathname.split("/").filter(Boolean).at(-1)+"/.")
