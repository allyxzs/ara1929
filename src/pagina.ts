export const pageHTML = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>ARA 1929 — Dessert Plating Planner</title>
<style>
*{box-sizing:border-box}body{margin:0;font-family:system-ui,sans-serif;background:radial-gradient(900px 520px at 10% -10%,#f8717133,transparent),radial-gradient(820px 520px at 112% 112%,#fbbf242b,transparent),#080a10;color:#f2f5f9}
.wrap{max-width:1160px;margin:auto;padding:22px}
header{display:flex;flex-wrap:wrap;gap:14px;align-items:center;justify-content:space-between}
.brand{font-weight:800;letter-spacing:.14em;color:#f87171}
.pill{display:inline-flex;flex-wrap:wrap;gap:6px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.16);border-radius:999px;padding:6px;backdrop-filter:blur(12px)}
.pill button{border:0;border-radius:999px;padding:8px 16px;background:transparent;color:#dbe7f3;font-weight:700;cursor:pointer}
.pill button.on{background:linear-gradient(90deg,#f87171,#fbbf24);color:#0a0e16}
h1{font-size:clamp(30px,5vw,54px);margin:18px 0 4px;line-height:1.08}.sub{color:#a9bccd;max-width:780px;line-height:1.55}
.card{background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.14);border-radius:26px;padding:22px;backdrop-filter:blur(14px);box-shadow:0 24px 60px rgba(0,0,0,.35);min-width:0;margin-top:18px}
.kpis{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:14px;margin-top:18px}
.kpi{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.12);border-radius:20px;padding:16px;min-width:0}
.kpi b{font-size:32px;display:block;overflow-wrap:anywhere;color:#f87171}.kpi span{color:#a9bccd;font-size:13px;text-transform:uppercase;letter-spacing:.08em}
.hero-title{font-size:13px;text-transform:uppercase;letter-spacing:.12em;color:#a9bccd;margin-bottom:12px}
.verdict{font-size:clamp(20px,3vw,28px);font-weight:800;line-height:1.3}
.row{display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;padding:12px 16px;border-radius:16px;background:rgba(255,255,255,.06);margin-top:10px;border-left:6px solid #f87171}
.row small{color:#a9bccd;display:block}
textarea{width:100%;min-height:170px;border-radius:16px;border:1px solid rgba(255,255,255,.2);background:#050a12;color:#eef4fb;padding:14px;font-family:ui-monospace,monospace}
.btn{border:0;border-radius:999px;padding:12px 24px;font-weight:800;background:linear-gradient(90deg,#f87171,#fbbf24);color:#0a0e16;cursor:pointer;margin-top:12px}
.note{color:#93a7ba;font-size:14px;line-height:1.55;margin-top:18px}
.hero{position:relative;width:min(430px,92vw);aspect-ratio:1;margin:6px auto;border-radius:50%;border:3px solid rgba(255,255,255,.35);background:radial-gradient(circle at 50% 50%,rgba(255,255,255,.10),rgba(255,255,255,.03) 62%,transparent 63%),conic-gradient(from 210deg,transparent 0 58%,#f8717188 72%,#fbbf2488 84%,transparent 96%)}
.unit{position:absolute;width:64px;height:64px;margin:-32px 0 0 -32px;border-radius:50%;overflow:hidden;background:rgba(255,255,255,.10);border:2px solid rgba(255,255,255,.4)}
.unit .fill{position:absolute;left:0;right:0;bottom:0;background:linear-gradient(180deg,#fbbf24,#f87171)}
.unit span{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:800;color:#10131a;text-align:center;padding:4px}
@media(max-width:640px){.wrap{padding:14px}.card{padding:16px}}
</style></head><body><div class="wrap">
<header><div class="brand">ARA 1929</div>
<nav class="pill" aria-label="Language"><button data-lang="en">EN</button><button data-lang="pt">PT</button><button data-lang="es">ES</button></nav></header>
<h1 data-i18n="title"></h1><p class="sub" data-i18n="subtitle"></p>
<section class="card"><div class="hero-title" data-i18n="hero"></div><div id="hero" class="hero"></div>
<div class="kpis"><div class="kpi"><b id="k1v">–</b><span data-i18n="k1"></span></div><div class="kpi"><b id="k2v">–</b><span data-i18n="k2"></span></div><div class="kpi"><b id="k3v">–</b><span data-i18n="k3"></span></div></div>
<p class="verdict" id="verdict"></p></section>
<section class="card"><div class="hero-title" data-i18n="items"></div><div id="rows"></div></section>
<section class="card"><div class="hero-title" data-i18n="try"></div><p class="sub" data-i18n="tryhint"></p>
<textarea id="input" spellcheck="false">{
 "components": [
  {
   "name": "chocolate sponge",
   "role": "base",
   "texture": "soft",
   "temp": "room",
   "sweet": 7,
   "acid": 1,
   "color": "brown"
  },
  {
   "name": "vanilla bean ice cream",
   "role": "cream",
   "texture": "creamy",
   "temp": "frozen",
   "sweet": 6,
   "acid": 0,
   "color": "cream"
  },
  {
   "name": "hazelnut praline crunch",
   "role": "crunch",
   "texture": "crisp",
   "temp": "room",
   "sweet": 8,
   "acid": 0,
   "color": "gold"
  },
  {
   "name": "macerated raspberries",
   "role": "fruit",
   "texture": "juicy",
   "temp": "cold",
   "sweet": 4,
   "acid": 7,
   "color": "red"
  },
  {
   "name": "salted caramel swoosh",
   "role": "sauce",
   "texture": "silky",
   "temp": "warm",
   "sweet": 9,
   "acid": 0,
   "color": "amber"
  },
  {
   "name": "mint leaves",
   "role": "garnish",
   "texture": "fresh",
   "temp": "cold",
   "sweet": 0,
   "acid": 1,
   "color": "green"
  }
 ]
}</textarea>
<button class="btn" id="run" data-i18n="run"></button><p class="note" id="status"></p></section>
<p class="note" data-i18n="limits"></p>
</div><script>
const I18N={"en":{"title":"Dessert Plating Planner","subtitle":"Plan a plated dessert like a pastry chef: components, textures, temperatures and a swoosh of sauce — scored for balance before you plate a single spoon.","hero":"Plate map · component positions","k1":"Balance score","k2":"Roles covered","k3":"Textures","items":"Highlights","try":"Try it with your own JSON","tryhint":"Edit the example and run it locally. Nothing leaves this machine.","run":"Run analysis","ok":"Done — result updated below.","err":"Could not parse that JSON. Check commas and quotes.","result":"Result","score":"Score","limits":"Honest limits: scores reward variety and contrast heuristics, not taste — your palate and your guests decide. Sweet/acid numbers are your own 0–10 estimates. Mind allergies and dietary restrictions of whoever will eat it; this tool does not check ingredients for safety.","v_balanced":"Balanced plate: contrast in texture, temperature and flavor. Plate it.","v_missing":"A role is missing — check the suggestions before plating.","v_flat":"Roles are covered but contrast is flat — vary texture or temperature.","v_sweet":"Sweetness dominates — add acidity or a bitter/fresh element."},"pt":{"title":"Dessert Plating Planner","subtitle":"Planeje uma sobremesa empratada como chef de confeitaria: componentes, texturas, temperaturas e uma pincelada de calda — pontuado por equilíbrio antes da primeira colherada.","hero":"Mapa do prato · posição dos componentes","k1":"Pontuação de equilíbrio","k2":"Papéis cobertos","k3":"Texturas","items":"Destaques","try":"Teste com seu próprio JSON","tryhint":"Edite o exemplo e rode localmente. Nada sai desta máquina.","run":"Executar análise","ok":"Pronto — resultado atualizado abaixo.","err":"Não consegui ler esse JSON. Confira vírgulas e aspas.","result":"Resultado","score":"Pontuação","limits":"Limites honestos: a pontuação premia heurísticas de variedade e contraste, não sabor — quem decide é o seu paladar e o dos convidados. Os números de doce/acidez são suas estimativas de 0–10. Atenção a alergias e restrições de quem vai comer; esta ferramenta não verifica segurança de ingredientes.","v_balanced":"Prato equilibrado: contraste de textura, temperatura e sabor. Emprate.","v_missing":"Falta um papel — veja as sugestões antes de empratar.","v_flat":"Papéis cobertos, mas o contraste está fraco — varie textura ou temperatura.","v_sweet":"A doçura domina — adicione acidez ou um elemento amargo/fresco."},"es":{"title":"Dessert Plating Planner","subtitle":"Planifica un postre emplatado como chef pastelero: componentes, texturas, temperaturas y un trazo de salsa — puntuado por equilibrio antes de la primera cucharada.","hero":"Mapa del plato · posición de los componentes","k1":"Puntuación de equilibrio","k2":"Roles cubiertos","k3":"Texturas","items":"Destacados","try":"Pruébalo con tu propio JSON","tryhint":"Edita el ejemplo y ejecútalo localmente. Nada sale de esta máquina.","run":"Ejecutar análisis","ok":"Listo — resultado actualizado abajo.","err":"No pude leer ese JSON. Revisa comas y comillas.","result":"Resultado","score":"Puntuación","limits":"Límites honestos: la puntuación premia heurísticas de variedad y contraste, no el sabor — deciden tu paladar y el de tus invitados. Los números de dulce/acidez son tus estimaciones de 0–10. Atención a alergias y restricciones de quien lo coma; esta herramienta no verifica la seguridad de los ingredientes.","v_balanced":"Plato equilibrado: contraste de textura, temperatura y sabor. Emplátalo.","v_missing":"Falta un rol — revisa las sugerencias antes de emplatar.","v_flat":"Roles cubiertos, pero el contraste es plano — varía textura o temperatura.","v_sweet":"El dulzor domina — añade acidez o un elemento amargo/fresco."}};
let lang=localStorage.getItem("ara1929-lang")||"en";if(!I18N[lang])lang="en";
let current=null;
function t(k){return I18N[lang][k]||k}
function render(d){current=d;document.getElementById("k1v").textContent=d.kpis[0];document.getElementById("k2v").textContent=d.kpis[1];document.getElementById("k3v").textContent=d.kpis[2];
document.getElementById("verdict").textContent=t("v_"+d.verdict);
const hero=document.getElementById("hero");hero.innerHTML="";
d.items.forEach(function(it,i){const u=document.createElement("div");u.className="unit";u.title=it.label;
const fill=document.createElement("div");fill.className="fill";fill.style.height=Math.max(4,Math.min(100,it.level))+"%";u.appendChild(fill);
const cap=document.createElement("span");cap.textContent=it.value;u.appendChild(cap);
if(it.x!==undefined&&it.x!==null){u.style.left=it.x+"%";u.style.top=it.y+"%"}
hero.appendChild(u)});
const rows=document.getElementById("rows");rows.innerHTML="";
d.items.forEach(function(it){const r=document.createElement("div");r.className="row";
const left=document.createElement("div");left.innerHTML="<b></b><small></small>";left.querySelector("b").textContent=it.label;left.querySelector("small").textContent=it.sub;
const right=document.createElement("b");right.textContent=it.value;r.appendChild(left);r.appendChild(right);rows.appendChild(r)})}
function apply(){document.documentElement.lang=lang==="pt"?"pt-BR":lang;
document.querySelectorAll("[data-i18n]").forEach(function(el){el.textContent=t(el.getAttribute("data-i18n"))});
document.querySelectorAll("[data-lang]").forEach(function(b){b.classList.toggle("on",b.getAttribute("data-lang")===lang)});
if(current)render(current)}
document.querySelectorAll("[data-lang]").forEach(function(b){b.addEventListener("click",function(){lang=b.getAttribute("data-lang");localStorage.setItem("ara1929-lang",lang);apply()})});
document.getElementById("run").addEventListener("click",function(){
let body;try{body=JSON.parse(document.getElementById("input").value)}catch(e){document.getElementById("status").textContent=t("err");return}
fetch("/api/plan",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(body)})
.then(function(r){return r.json()}).then(function(d){if(d.error){document.getElementById("status").textContent=t("err");return}
render(d);document.getElementById("status").textContent=t("ok")})
.catch(function(){document.getElementById("status").textContent=t("err")})});
apply();
fetch("/api/demo").then(function(r){return r.json()}).then(render);
</script></body></html>
`;
