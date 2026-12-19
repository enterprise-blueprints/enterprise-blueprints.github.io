// Checks the editing helpers in scripts/lib/model.mjs on a copy of data/, so a
// change to the data format that the helpers don't follow fails here first.
import assert from "node:assert"
import fs from "node:fs"
import os from "node:os"
import path from "node:path"

const copy = fs.mkdtempSync(path.join(os.tmpdir(), "blueprints-"))
for (const f of fs.readdirSync("data")) if (f.endsWith(".json")) fs.copyFileSync(path.join("data", f), path.join(copy, f))
process.env.BLUEPRINTS_DATA = copy
const { open, slugs, shared, capabilityClashes } = await import("./lib/model.mjs")

try {
  // Saving without changes leaves every file as it was.
  for (const s of slugs()) {
    const d = open(s), before = fs.readFileSync(d.file, "utf8")
    d.save()
    assert.equal(fs.readFileSync(d.file, "utf8"), before, "Saving " + s + " unchanged rewrote it")
  }

  // Each record the helpers look up is found once.
  const g = open("grants")
  for (const id of ["req.contact", "component.contactcenter", "step.answer", "process.questions", "screen.questions", "contactId", "control.oversight"]) g.find(id)
  assert.equal(g.processOf("step.answer").id, "process.questions")

  // A new requirement is wired into its challenge, process, components and screen.
  const req = { id: "req.test", title: "Test", step: "step.answer", capability: "cap.contact", measure: "measure.firstcontact", problem: "p", statement: "s", story: "t", rule: "r", acceptance: ["a"], entities: ["contactId"] }
  g.addRequirement(req, { challenge: g.challenges[0].id, screen: { id: "screen.questions", part: { ui: "form", label: "Test", items: ["x"] } } })
  assert(g.challenges[0].requirements.includes("req.test"))
  assert(g.find("screen.questions").requirements.includes("req.test"))
  assert(g.find(g.find("screen.questions").component).requirements.includes("req.test"))

  // A shared system gets a node, a connection and an existing binding in every implementation.
  const lib = shared()
  const free = lib.data.components.find(c => !g.components.some(x => x.id === c.id))
  const integ = { id: "integration.test", fromComponent: "component.applications", toComponent: free.id, exchange: "x" }
  g.addSharedSystem(free.id, {
    integrations: [integ],
    deploy: Object.fromEntries(g.implementations.map(im => [im.id, { zone: "agency", node: "node.test", connectTo: g.nodeOf(im.id, "component.applications"), method: "m", implementation: "i" }])),
  })
  for (const im of g.implementations) {
    assert(im.nodes.some(n => n.id === "node.test"))
    assert(im.connections.some(c => c.between.includes("node.test") && c.integrations.includes("integration.test")))
    assert(im.bindings.some(b => b.component === free.id && b.existing))
  }

  // A pattern without a record, such as the caseload, reads the domain's own records.
  const own = { step: "step.answer", capability: "cap.contact", measure: "measure.firstcontact", problem: "p", statement: "s", story: "t", acceptance: ["a"] }
  assert.throws(() => g.adoptPattern("pattern.caseload", own, { challenge: g.challenges[0].id }), /has no record/)
  assert.deepEqual(g.adoptPattern("pattern.caseload", { ...own, entities: ["contactId"] }, { challenge: g.challenges[0].id }).entities, ["contactId"])

  // A shared capability is copied without the first domain's own scope and sources.
  const h = open("hiring")
  assert.deepEqual(Object.keys(h.addCapability("cap.payments", { group: h.capabilityGroups[0].id })), ["id", "title", "description"])

  // Mistakes are refused with a message.
  assert.throws(() => g.adoptPattern("pattern.contact", {}, {}), /already adopts/)
  assert.throws(() => g.addRequirement({ ...req, id: "req.test2" }), /Name the challenge/)
  assert.throws(() => g.addRequirement({ ...req, id: "req.test2", sources: ["source.none"] }, { challenge: g.challenges[0].id }), /cites source.none/)
  assert.throws(() => g.replace("req.contact", "statement", "the", "a"), /not once/)
  assert.throws(() => g.addCapability({ id: "cap.search", title: "Surveillance search", description: "Something else." }, { group: g.capabilityGroups[0].id }), /means “Records search” in/)
  assert.equal(capabilityClashes(open("hiring").data.capabilities, { except: "hiring" }).length, 0, "A domain’s own capabilities clash with another domain’s")
  assert.throws(() => g.addLeadsTo("step.answer", { domain: "claims", step: "step.none" }), /has no step/)
  console.log("Checked the editing helpers on a copy of " + slugs().length + " domains.")
} finally {
  fs.rmSync(copy, { recursive: true, force: true })
}
