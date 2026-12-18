import { test } from "node:test";
import assert from "node:assert/strict";
import { makeServer, ENDPOINT } from "../src/servidor.ts";

test("health, demo and POST endpoint", async () => {
  const server = makeServer();
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const base = "http://127.0.0.1:" + server.address().port;
  try {
    const health = await (await fetch(base + "/api/health")).json();
    assert.equal(health.ok, true);
    assert.equal(health.agente, "ara1929");
    assert.equal(health.porta, 19290);
    const demo = await (await fetch(base + "/api/demo")).json();
    assert.ok(Array.isArray(demo.items) && demo.items.length > 0);
    assert.equal(demo.kpis.length, 3);
    const page = await (await fetch(base + "/")).text();
    assert.ok(page.includes('data-lang="pt"'));
    const posted = await (await fetch(base + ENDPOINT, {
      method: "POST", headers: { "content-type": "application/json" },
      body: JSON.stringify({"components": [{"name": "chocolate sponge", "role": "base", "texture": "soft", "temp": "room", "sweet": 7, "acid": 1, "color": "brown"}, {"name": "vanilla bean ice cream", "role": "cream", "texture": "creamy", "temp": "frozen", "sweet": 6, "acid": 0, "color": "cream"}, {"name": "hazelnut praline crunch", "role": "crunch", "texture": "crisp", "temp": "room", "sweet": 8, "acid": 0, "color": "gold"}, {"name": "macerated raspberries", "role": "fruit", "texture": "juicy", "temp": "cold", "sweet": 4, "acid": 7, "color": "red"}, {"name": "salted caramel swoosh", "role": "sauce", "texture": "silky", "temp": "warm", "sweet": 9, "acid": 0, "color": "amber"}, {"name": "mint leaves", "role": "garnish", "texture": "fresh", "temp": "cold", "sweet": 0, "acid": 1, "color": "green"}]}),
    })).json();
    assert.ok(Array.isArray(posted.items) && posted.items.length > 0);
    const bad = await fetch(base + ENDPOINT, { method: "POST", body: "{nope" });
    assert.equal(bad.status, 400);
  } finally {
    server.close();
  }
});
