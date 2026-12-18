import { demoResult } from "./core.ts";

// Deterministic SVG: the five balance dimensions of the demo plate.
export function graficoSVG(): string {
  const d = demoResult();
  const dims: [string, number][] = [
    ["Roles", d.dimensions.roles], ["Textures", d.dimensions.textures],
    ["Temperatures", d.dimensions.temperatures], ["Sweet-acid", d.dimensions.sweetAcid],
    ["Colors", d.dimensions.colors],
  ];
  const W = 880, rowH = 44, H = 80 + dims.length * rowH;
  let body = "";
  dims.forEach(([label, v], i) => {
    const y = 64 + i * rowH;
    const w = Math.round(v * 5.2);
    body += `<text x="24" y="${y + 20}" fill="#dbe7f3" font-size="16" font-family="sans-serif">${label}</text>`;
    body += `<rect x="210" y="${y}" width="520" height="24" rx="8" fill="#ffffff18"/>`;
    body += `<rect x="210" y="${y}" width="${w}" height="24" rx="8" fill="#f87171"/>`;
    body += `<text x="${222 + w}" y="${y + 20}" fill="#a9bccd" font-size="15" font-family="sans-serif">${v}</text>`;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">` +
    `<rect width="${W}" height="${H}" fill="#080a10"/>` +
    `<text x="24" y="38" fill="#f2f5f9" font-size="22" font-weight="bold" font-family="sans-serif">ARA 1929 — Demo plate balance (score ${d.score}/100)</text>` +
    body + `</svg>\n`;
}
