import { test } from "node:test";
import assert from "node:assert/strict";
import { plan, demoResult } from "../src/core.ts";
import { graficoSVG } from "../src/grafico.ts";

test("demo plate is balanced with all roles", () => {
  const d = demoResult();
  assert.equal(d.verdict, "balanced");
  assert.equal(d.missingRoles.length, 0);
  assert.ok(d.score >= 70, String(d.score));
  assert.equal(d.items.length, 6);
});

test("plate map positions stay on the plate", () => {
  for (const it of demoResult().items) {
    assert.ok(it.x >= 5 && it.x <= 95 && it.y >= 5 && it.y <= 95, it.label);
  }
  const base = demoResult().items[0];
  assert.equal(base.x, 50); assert.equal(base.y, 50);
});

test("missing roles are named with suggestions", () => {
  const d = plan({ components: [{ name: "cake", role: "base", texture: "soft", temp: "room", sweet: 8, acid: 0, color: "brown" }] });
  assert.equal(d.verdict, "missing");
  assert.ok(d.missingRoles.includes("crunch"));
  assert.ok(d.suggestions.length >= 3);
});

test("empty components are rejected", () => {
  assert.throws(() => plan({ components: [] }));
  assert.throws(() => plan({}));
});

test("sweetness without acid is flagged when roles complete", () => {
  const mk = (role: string) => ({ name: role, role, texture: "t-" + role, temp: "room", sweet: 9, acid: 0, color: "c-" + role });
  const d = plan({ components: ["base","cream","crunch","fruit","sauce","garnish"].map(mk) });
  assert.equal(d.verdict, "sweet");
});

test("grafico is deterministic", () => {
  assert.equal(graficoSVG(), graficoSVG());
  assert.ok(graficoSVG().includes("Sweet-acid"));
});
