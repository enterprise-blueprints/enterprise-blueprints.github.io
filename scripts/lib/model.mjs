// Helpers for editing the domain data in data/*.json.
//
// A change script imports these, opens one or more domains, makes its edits
// and saves. Each helper wires a record into every place the build expects it,
// so a script states what to add, not where each ID must be repeated. A helper
// throws as soon as something it needs is missing, and nothing is written until
// save() is called. Run `npm test` after every change. docs/editing.md shows
// each helper with an example.

import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..")
// BLUEPRINTS_DATA points the helpers at a copy of data/, for trying a change out.
const dataDir = process.env.BLUEPRINTS_DATA || path.join(root, "data")
const write = (file, data) => fs.writeFileSync(file, JSON.stringify(data, null, 2) + "\n")
const fail = message => { throw new Error(message) }
const pushNew = (list, ...items) => { for (const x of items) if (!list.includes(x)) list.push(x) }
const clone = x => structuredClone(x)

// Insert item after the element whose id is `after`, or at the end.
function insert(list, item, after) {
  if (list.some(x => x.id !== undefined && x.id === item.id)) fail(item.id + " already exists")
  if (!after) { list.push(item); return item }
  const i = list.findIndex(x => x.id === after || x.key === after)
  if (i < 0) fail("Can't insert " + item.id + " after " + after + ", which doesn't exist")
  list.splice(i + 1, 0, item)
  return item
}

// Add a sentence to a text field, with one space between.
function appendText(obj, field, text) {
  if (typeof obj[field] !== "string") fail((obj.id || obj.key) + " has no text field " + field)
  obj[field] = obj[field].trimEnd() + " " + text.trim()
}

// Replace text that must occur exactly once.
function replaceText(obj, field, from, to) {
  const s = obj[field]
  if (typeof s !== "string") fail((obj.id || obj.key) + " has no text field " + field)
  const n = s.split(from).length - 1
  if (n !== 1) fail((obj.id || obj.key) + "." + field + " contains “" + from + "” " + n + " times, not once")
  obj[field] = s.replace(from, to)
}

// A domain file is named for its level of government and its slug, such as federal-appeals.json or state-courts.json.
const domainFiles = () => fs.readdirSync(dataDir).filter(f => /^(federal|state)-.+\.json$/.test(f))
export const slugs = () => domainFiles().map(f => f.replace(/^(federal|state)-/, "").slice(0, -5)).sort()

export function shared() {
  const file = path.join(dataDir, "shared.json")
  const data = JSON.parse(fs.readFileSync(file, "utf8"))
  return {
    data,
    pattern: id => data.patterns.find(p => p.id === id) || fail("data/shared.json has no " + id),
    system: id => data.components.find(c => c.id === id) || fail("data/shared.json has no " + id),
    save: () => write(file, data),
  }
}

export function open(slug) {
  const name = domainFiles().find(f => f.replace(/^(federal|state)-/, "") === slug + ".json")
  if (!name) fail("No domain " + slug + " in data/")
  const file = path.join(dataDir, name)
  return new Domain(slug, file, JSON.parse(fs.readFileSync(file, "utf8")))
}

// Run fn on every domain and save each one fn returns true for.
export function everyDomain(fn) {
  const changed = []
  for (const slug of slugs()) {
    const d = open(slug)
    if (fn(d)) { d.save(); changed.push(slug) }
  }
  return changed
}

// A capability ID means the same thing in every domain that uses it. Returns a
// message for each capability whose ID another domain uses with a different
// title or description. A generator that writes a whole domain can call it
// before writing, with except set to the new domain's slug.
export function capabilityClashes(capabilities, { except } = {}) {
  const messages = []
  for (const slug of slugs().filter(s => s !== except)) {
    for (const theirs of open(slug).data.capabilities) {
      const mine = capabilities.find(c => c.id === theirs.id)
      if (mine && (mine.title !== theirs.title || mine.description !== theirs.description))
        messages.push(mine.id + " means “" + theirs.title + "” in " + slug + ". Copy that capability by passing its ID, or choose another ID.")
    }
  }
  return messages
}

// Change a shared pattern's rule, and the opening of every adopting domain's rule to match.
export function setPatternRule(patternId, rule) {
  const lib = shared(), p = lib.pattern(patternId), old = p.requirement.rule
  p.requirement.rule = rule
  const changed = everyDomain(d => {
    const q = d.requirements.find(x => x.pattern === patternId)
    if (!q) return false
    if (!q.rule.startsWith(old)) fail(d.slug + "'s " + q.id + " doesn't open with the pattern's rule")
    q.rule = rule + q.rule.slice(old.length)
    return true
  })
  lib.save()
  return changed
}

class Domain {
  constructor(slug, file, data) {
    this.slug = slug
    this.file = file
    this.data = data
  }

  save() { write(this.file, this.data) }

  // The lists a change script uses most.
  get models() { return this.data.referenceModels }
  get requirements() { return this.models.functional.requirements }
  get components() { return this.models.technical.components }
  get integrations() { return this.models.technical.integrations }
  get entities() { return this.models.technical.entities }
  get controls() { return this.models.technical.controls }
  get implementations() { return this.models.technical.implementations }
  get screens() { return this.models.experience.screens }
  get challenges() { return this.models.business.challenges }
  get capabilityGroups() { return this.models.business.capabilityGroups }
  get glossary() { return this.models.business.domain.glossary }
  get steps() { return this.data.processes.flatMap(p => p.steps) }

  // Any record with this id, or the entity with this key. Nodes repeat across
  // implementations, so find them with node(impl, id).
  find(id) {
    const hits = []
    const walk = (x, inImpl) => {
      if (Array.isArray(x)) return x.forEach(y => walk(y, inImpl))
      if (!x || typeof x !== "object") return
      if ((x.id === id || (x.key === id && x.fields)) && !(inImpl && id.startsWith("node."))) hits.push(x)
      for (const [k, v] of Object.entries(x)) walk(v, inImpl || k === "implementations")
    }
    walk(this.data, false)
    if (!hits.length) fail(this.slug + " has no " + id)
    if (hits.length > 1) fail(this.slug + " has " + hits.length + " records with id " + id)
    return hits[0]
  }
  has(id) { try { this.find(id); return true } catch { return false } }
  processOf(stepId) { return this.data.processes.find(p => p.steps.some(s => s.id === stepId)) || fail(this.slug + " has no step " + stepId) }
  implementation(id) { return this.implementations.find(i => i.id === id) || fail(this.slug + " has no " + id) }
  node(implId, nodeId) { return this.implementation(implId).nodes.find(n => n.id === nodeId) || fail(implId + " has no " + nodeId) }
  // The node a component is bound to in an implementation.
  nodeOf(implId, componentId) {
    return (this.implementation(implId).bindings.find(b => b.component === componentId) || fail(implId + " doesn't bind " + componentId)).node
  }

  append(id, field, text) { appendText(this.find(id), field, text); return this }
  replace(id, field, from, to) { replaceText(this.find(id), field, from, to); return this }

  // Add a capability: an object of the domain's own, or the id of a shared
  // capability, which is copied unchanged from the first domain that has it.
  addCapability(cap, { group, after } = {}) {
    if (typeof cap === "string") {
      if (this.data.capabilities.some(c => c.id === cap)) return this.data.capabilities.find(c => c.id === cap)
      const source = slugs().filter(s => s !== this.slug).map(open).find(d => d.data.capabilities.some(c => c.id === cap))
      if (!source) fail("No domain has " + cap + " to copy. Pass the capability itself.")
      // Copy only the shared part: each domain writes its own scope and cites its own sources.
      const { id, title, description } = source.data.capabilities.find(c => c.id === cap)
      cap = { id, title, description }
    } else {
      const [clash] = capabilityClashes([cap], { except: this.slug })
      if (clash) fail(clash)
    }
    insert(this.data.capabilities, cap, after)
    if (!group) fail("Name the capability group for " + cap.id)
    pushNew((this.capabilityGroups.find(g => g.id === group) || fail(this.slug + " has no " + group)).capabilities, cap.id)
    return cap
  }

  addProcess(process, { after } = {}) { return insert(this.data.processes, process, after) }
  addStep(processId, step, { after } = {}) { return insert(this.find(processId).steps, step, after) }
  addMeasure(measure, { after } = {}) { return insert(this.data.measures, measure, after) }
  addSource(source, { after } = {}) { return insert(this.data.sources, source, after) }
  addTerm(term, { after } = {}) { return insert(this.glossary, term, after) }
  addControl(control, { after } = {}) { return insert(this.controls, control, after) }
  addEntity(entity, { after } = {}) {
    if (this.entities.some(e => e.key === entity.key)) fail(this.slug + " already has " + entity.key)
    return insert(this.entities, entity, after)
  }

  // A component carries a requirement: its requirement, capability and records.
  carry(componentId, req) {
    const c = this.find(componentId)
    if (c.layer === "layer.systems") fail(componentId + " is a system component, so it carries no requirements. Use the interface that reaches it.")
    pushNew(c.requirements, req.id)
    pushNew(c.capabilities, req.capability)
    pushNew(c.entities, ...(req.entities || []))
  }

  // Add a requirement and wire it in. Options:
  //   after       the requirement to insert it after
  //   challenge   the one challenge it answers (required)
  //   components  services, records or exchanges that carry it
  //   screen      { id, part, region } puts a layout part naming it on a screen,
  //               and the screen's component then carries it
  // The step's process gains the requirement's capability if it lacks it.
  addRequirement(req, { after, challenge, components = [], screen } = {}) {
    if (!challenge) fail("Name the challenge " + req.id + " answers")
    if (!this.data.capabilities.some(c => c.id === req.capability)) fail(this.slug + " has no capability " + req.capability + ". Add it first.")
    for (const e of req.entities || []) if (!this.entities.some(x => x.key === e)) fail(req.id + " names " + e + ", which " + this.slug + " doesn't keep")
    for (const id of req.sources || []) if (!this.data.sources.some(x => x.id === id)) fail(req.id + " cites " + id + ", which " + this.slug + " doesn't have. Add it first with addSource.")
    insert(this.requirements, req, after)
    pushNew(this.processOf(req.step).capabilities, req.capability)
    pushNew(this.find(challenge).requirements, req.id)
    for (const c of components) this.carry(c, req)
    if (screen) this.layOut(screen.id, req, screen.part, screen.region)
    return req
  }

  // Put a part that names a requirement on a screen, and wire the screen and its component.
  layOut(screenId, req, part, region = "main") {
    if (typeof req === "string") req = this.find(req)
    const s = this.find(screenId)
    if (!part) fail("Give the part of " + screenId + " that shows " + req.id)
    pushNew(s.requirements, req.id)
    ;(s.layout[region] ||= []).push({ ...part, requirement: req.id })
    this.carry(s.component, req)
  }

  // Add a screen, wiring each requirement it lists into its component.
  addScreen(screen, { after } = {}) {
    for (const id of screen.requirements) {
      if (!JSON.stringify(screen.layout).includes('"requirement":"' + id + '"')) fail(screen.id + " lists " + id + " but no part of its layout names it")
      this.carry(screen.component, this.find(id))
    }
    return insert(this.screens, screen, after)
  }

  // Adopt a shared pattern. own holds the domain's part of the requirement:
  // step, measure, problem, statement, story, acceptance, extra entities,
  // ruleExtra, a sentence added after the pattern's rule, sources, the domain's
  // own that its copy rests on, and capability, the domain's own, for a pattern
  // that names none, such as tasks or conflicts. record gives the pattern record's extra fields and relationship if the domain lacks it.
  // A pattern without a record, such as the caseload, needs own.entities, the domain's records it reads.
  // control gives the domain's description, threat, components and check if the
  // pattern has a control the domain lacks.
  adoptPattern(patternId, own, { record, control, group, ...options } = {}) {
    const p = shared().pattern(patternId)
    if (this.requirements.some(q => q.pattern === patternId)) fail(this.slug + " already adopts " + patternId)
    const capability = p.capability || own.capability || fail(patternId + " names no capability, so pass own.capability, one of the domain’s own")
    if (p.capability) this.addCapability(p.capability, { group })
    if (!p.record && !own.entities?.length) fail(patternId + " has no record, so pass own.entities, the domain’s records it reads")
    if (p.record && !this.entities.some(e => e.key === p.record.key)) {
      if (!record) fail(this.slug + " lacks " + p.record.key + ". Pass record: { fields, relationship }.")
      this.addEntity({ title: p.record.title, key: p.record.key, fields: [...p.record.fields, ...(record.fields || [])], relationship: record.relationship }, { after: record.after })
    }
    if (p.control && !this.controls.some(c => c.id === p.control.id)) {
      if (!control) fail(patternId + " brings " + p.control.id + ". Pass control: { description, threat, components, check }.")
      this.addControl({ id: p.control.id, title: p.control.title, description: control.description, family: p.control.family, threat: control.threat, components: control.components, check: control.check })
    }
    const { ruleExtra, entities = [], capability: _, ...rest } = own
    const req = {
      id: p.requirement.id, pattern: patternId, title: p.requirement.title, step: rest.step, capability, measure: rest.measure,
      problem: rest.problem, statement: rest.statement, story: rest.story,
      rule: p.requirement.rule + (ruleExtra ? " " + ruleExtra : ""),
      ...(rest.sources ? { sources: rest.sources } : {}),
      acceptance: rest.acceptance, entities: p.record ? [p.record.key, ...entities.filter(e => e !== p.record.key)] : entities,
    }
    return this.addRequirement(req, options)
  }

  // Add a node to an implementation, after a given node or at the end of its zone.
  addNode(implId, node, { after } = {}) {
    const im = this.implementation(implId)
    if (!im.zones.some(z => z.id === node.zone)) fail(implId + " has no zone " + node.zone)
    if (!after) { const last = im.nodes.findLastIndex(n => n.zone === node.zone); after = last >= 0 ? im.nodes[last].id : undefined }
    return insert(im.nodes, node, after)
  }

  // Carry integrations between two nodes: over the connection that joins them,
  // or over a new one with this method.
  connect(implId, a, b, integrations, method) {
    const im = this.implementation(implId)
    for (const n of [a, b]) if (!im.nodes.some(x => x.id === n)) fail(implId + " has no " + n)
    let c = im.connections.find(x => x.between.includes(a) && x.between.includes(b))
    if (!c) {
      if (!method) fail(implId + " has no connection between " + a + " and " + b + ". Pass its method.")
      c = { between: [a, b], method, integrations: [] }
      im.connections.push(c)
    }
    pushNew(c.integrations, ...integrations)
    return c
  }

  bind(implId, binding) {
    const im = this.implementation(implId)
    if (im.bindings.some(b => b.component === binding.component)) fail(implId + " already binds " + binding.component)
    im.bindings.push(binding)
    return binding
  }

  addIntegration(integration, { after } = {}) {
    for (const k of ["fromComponent", "toComponent"]) this.find(integration[k])
    return insert(this.integrations, integration, after)
  }

  // Connect a system component that data/shared.json lists. Options:
  //   after         the component to insert it after
  //   integrations  the integrations to and from it
  //   deploy        for each implementation id: { zone, title, connectTo, method,
  //                 product, implementation }. The node is node.<name>, its
  //                 integrations cross to the node that runs the other end.
  addSharedSystem(id, { after, integrations = [], deploy = {} } = {}) {
    const sys = clone(shared().system(id))
    insert(this.components, { id: sys.id, title: sys.title, layer: "layer.systems", kind: sys.kind, owner: sys.owner, description: sys.description, capabilities: [], requirements: [], entities: [] }, after)
    for (const i of integrations) this.addIntegration(i)
    const missing = this.implementations.map(i => i.id).filter(i => !deploy[i])
    if (missing.length) fail("Say how " + id + " is deployed in " + missing.join(", "))
    for (const [implId, dep] of Object.entries(deploy)) this.deploySystem(implId, id, dep, integrations)
    return sys
  }

  // Give a system component its own node, connection and existing binding.
  deploySystem(implId, componentId, { node, zone, title, connectTo, method, product, implementation }, integrations) {
    const c = this.find(componentId)
    const nodeId = node || "node." + componentId.split(".")[1]
    this.addNode(implId, { id: nodeId, title: title || c.title, zone })
    const ids = (integrations || this.integrations.filter(i => i.fromComponent === componentId || i.toComponent === componentId)).map(i => i.id)
    this.connect(implId, nodeId, connectTo, ids, method)
    this.bind(implId, { component: componentId, product: product || c.title, implementation, existing: true, node: nodeId })
  }

  // A step leads into a step of another domain.
  addLeadsTo(stepId, to) {
    const s = this.find(stepId)
    const other = open(to.domain)
    if (!other.steps.some(x => x.id === to.step)) fail(to.domain + " has no step " + to.step)
    s.leadsTo ||= []
    if (s.leadsTo.some(x => x.domain === to.domain && x.step === to.step)) fail(stepId + " already leads to " + to.domain + " " + to.step)
    s.leadsTo.push({ domain: to.domain, step: to.step })
  }
}
