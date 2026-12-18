// ARA 1929 Dessert Plating Planner — component balance + plate map.
export const ROLES = ["base", "cream", "crunch", "fruit", "sauce", "garnish"];
const ROLE_RADIUS: Record<string, number> = { base: 0, cream: 22, crunch: 30, fruit: 34, sauce: 38, garnish: 26 };
const ROLE_ANGLE: Record<string, number> = { base: 0, cream: -50, crunch: 40, fruit: 130, sauce: 200, garnish: -120 };

export interface Component {
  name: string; role: string; texture: string; temp: string;
  sweet: number; acid: number; color: string;
}

function clamp10(v: any): number { const n = Number(v); return isNaN(n) ? 0 : Math.max(0, Math.min(10, n)); }

export function plan(input: any): any {
  const raw: any[] = Array.isArray(input && input.components) ? input.components : [];
  if (raw.length === 0) throw new Error("components must be a non-empty array");
  const comps: Component[] = raw.map((c: any, i: number) => ({
    name: String(c.name || "component " + (i + 1)),
    role: String(c.role || "garnish").toLowerCase(),
    texture: String(c.texture || "soft").toLowerCase(),
    temp: String(c.temp || "room").toLowerCase(),
    sweet: clamp10(c.sweet), acid: clamp10(c.acid),
    color: String(c.color || "cream").toLowerCase(),
  }));
  const rolesPresent = ROLES.filter((r) => comps.some((c) => c.role === r));
  const missing = ROLES.filter((r) => !rolesPresent.includes(r));
  const textures = new Set(comps.map((c) => c.texture));
  const temps = new Set(comps.map((c) => c.temp));
  const colors = new Set(comps.map((c) => c.color));
  const sweetAvg = comps.reduce((a, c) => a + c.sweet, 0) / comps.length;
  const acidMax = Math.max(...comps.map((c) => c.acid));
  const dims = {
    roles: Math.round((rolesPresent.length / ROLES.length) * 100),
    textures: Math.min(100, textures.size * 20),
    temperatures: Math.min(100, temps.size * 34),
    sweetAcid: Math.max(0, Math.round(100 - Math.max(0, sweetAvg - 5) * 14 + Math.min(20, acidMax * 3))),
    colors: Math.min(100, colors.size * 22),
  };
  const score = Math.round((dims.roles + dims.textures + dims.temperatures + dims.sweetAcid + dims.colors) / 5);
  const suggestions: string[] = missing.map((r) => "add a " + r + " component");
  if (textures.size < 4) suggestions.push("add a contrasting texture (crisp or juicy)");
  if (temps.size < 3) suggestions.push("add temperature contrast (frozen or warm element)");
  if (acidMax < 3) suggestions.push("add acidity (fruit, citrus or yogurt) to cut sweetness");
  const verdict = missing.length > 0 ? "missing"
    : sweetAvg > 6.5 && acidMax < 3 ? "sweet"
    : score >= 70 ? "balanced" : "flat";
  const seenRole: Record<string, number> = {};
  const items = comps.map((c) => {
    const k = seenRole[c.role] = (seenRole[c.role] || 0) + 1;
    const ang = ((ROLE_ANGLE[c.role] ?? 0) + (k - 1) * 35) * Math.PI / 180;
    const rad = (ROLE_RADIUS[c.role] ?? 30) + (k - 1) * 4;
    return {
      label: c.name, value: c.role,
      sub: c.texture + " · " + c.temp + " · sweet " + c.sweet + "/10 · acid " + c.acid + "/10 · " + c.color,
      level: Math.round(c.sweet * 10),
      x: Math.round((50 + rad * Math.cos(ang)) * 10) / 10,
      y: Math.round((50 + rad * Math.sin(ang)) * 10) / 10,
    };
  });
  return {
    verdict, score, dimensions: dims, missingRoles: missing, suggestions,
    sweetAverage: Math.round(sweetAvg * 10) / 10, acidPeak: acidMax,
    kpis: [score + " / 100", rolesPresent.length + " / " + ROLES.length, String(textures.size)],
    items,
  };
}

export function analyze(input: any): any { return plan(input || {}); }
export function demoResult(): any {
  return plan({ components: [
    { name: "chocolate sponge", role: "base", texture: "soft", temp: "room", sweet: 7, acid: 1, color: "brown" },
    { name: "vanilla bean ice cream", role: "cream", texture: "creamy", temp: "frozen", sweet: 6, acid: 0, color: "cream" },
    { name: "hazelnut praline crunch", role: "crunch", texture: "crisp", temp: "room", sweet: 8, acid: 0, color: "gold" },
    { name: "macerated raspberries", role: "fruit", texture: "juicy", temp: "cold", sweet: 4, acid: 7, color: "red" },
    { name: "salted caramel swoosh", role: "sauce", texture: "silky", temp: "warm", sweet: 9, acid: 0, color: "amber" },
    { name: "mint leaves", role: "garnish", texture: "fresh", temp: "cold", sweet: 0, acid: 1, color: "green" },
  ] });
}
