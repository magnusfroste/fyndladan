#!/usr/bin/env node
/* verify.cjs – kontrollerar Fyndlådans data, regler och faktakopplingar. Kör: node verify.cjs */
const fs = require("fs");
const path = require("path");
global.window = {};
require("./public/data.js");
const D = window.FYND;
const app = fs.readFileSync(path.join(__dirname, "public/app.js"), "utf8");
const html = fs.readFileSync(path.join(__dirname, "public/index.html"), "utf8");
let fel = [];
const ok = (c, m) => { if (!c) fel.push(m); };

ok(Array.isArray(D.UPPGIFTER) && D.UPPGIFTER.length === 15, "ska vara 15 uppgifter");
ok(D.NIVAER.length === 3, "ska vara 3 nivåer");
for (let n = 1; n <= 3; n++) {
  const i = D.UPPGIFTER.filter(u => u.niva === n);
  ok(i.length === 5, "nivå " + n + " ska ha 5 uppgifter, har " + i.length);
}
const sedda = new Set();
for (const u of D.UPPGIFTER) {
  ok(typeof u.fraga === "string" && u.fraga.length > 20, "fråga saknas: " + u.ritning);
  ok(u.fraga.trim().endsWith("?"), "frågan ska sluta med frågetecken: " + u.fraga);
  ok(!sedda.has(u.fraga), "dubbl. fråga: " + u.fraga);
  sedda.add(u.fraga);
  ok(app.includes("    " + u.ritning + ": function"), "ritning saknas i app.js: " + u.ritning);
  ok(Array.isArray(u.alt) && u.alt.length === 3, "exakt 3 val krävs: " + u.fraga);
  ok(u.r === 0 || u.r === 1 || u.r === 2, "rätt svar utanför 0–2: " + u.fraga);
  const unika = new Set(u.alt);
  ok(unika.size === 3, "dubbla svarsalternativ: " + u.fraga);
  for (const v of u.alt) ok(v.length >= 3 && v.length <= 60, "valets text ska vara kort: " + v);
  ok(typeof u.forklaring === "string" && u.forklaring.length > 60, "förklaringen för kort: " + u.fraga);
  ok(!/speechSynthesis/.test(u.forklaring), "ingen talsyntes i texten");
}
/* röst: varje replik appen säger ska ha en mp3 */
const lines = {};
try {
  const src = fs.readFileSync(path.join(__dirname, "public/ljud/lines.js"), "utf8");
  const sandbox = { window: {} };
  new Function("window", src)(sandbox.window);
  Object.assign(lines, sandbox.window.__ROST || {});
} catch (e) { fel.push("ljud/lines.js kan inte läsas: " + e.message); }
const sagt = [];
for (const n of D.NIVAER) sagt.push(n.intro);
for (const u of D.UPPGIFTER) { sagt.push(u.fraga); sagt.push(D.RATT + " " + u.forklaring); sagt.push(u.forklaring); }
sagt.push(D.FEL1, D.FEL2, D.NIVA_KLAR, D.ALLA_KLARA, D.SLUT_RAD);
const utan = sagt.filter(t => !lines[t]);
ok(utan.length === 0, "repliker utan mp3 (" + utan.length + "): " + utan.slice(0, 3).join(" | "));
for (const [t, f] of Object.entries(lines)) {
  ok(fs.existsSync(path.join(__dirname, "public/ljud", f + ".mp3")), "mp3 saknas för fil-id " + f);
}
/* ingen talsyntes någonstans i appens kod */
for (const f of ["public/app.js", "public/data.js", "public/ljud/rosten.js"]) {
  ok(!fs.readFileSync(path.join(__dirname, f), "utf8").includes("speechSynthesis"), "talsyntes i " + f);
}
/* läroplanen: citaten ska stå ordagrant i index.html */
const citat = [
  "Nordens kulturmöten med andra delar av världen genom vikingars resor och medeltidens handelssystem.",
  "Statsbildning och kristendomens etablerande i Norden samt konsekvenser av dessa förändringar.",
  "Vad historiska källor är, till exempel arkeologiska fynd, texter, muntliga berättelser och digitalt material, och hur de kan användas för att ge kunskaper om det förflutna."
];
for (const c of citat) ok(html.includes(c), "Lgr22-citatet står inte ordagrant: " + c.slice(0, 50) + "…");
/* fakta: källorna som anges ska vara de vi avser */
const kallor = D.UPPGIFTER.map(u => u.forklaring).join(" ");
for (const k of ["dirhamer", "Gjermundbu", "Magnus Erikssons landslag", "Olof Skötkonung", "Hansan", "Santiago de Compostela"]) {
  ok(kallor.includes(k), "saknad faktauppgift: " + k);
}
ok(!/alltid|aldrig|100 %/.test(kallor), "inga orimliga absoluta påståenden");
/* regler */
ok(app.includes('skicka("round_start")') && app.includes("round_done"), "kodsnuttens events saknas");
ok(app.includes('skicka("hint")') && app.includes('skicka("sound_off")') && app.includes('skicka("level"'), "fler events saknas");
ok(!/game ?over|förlorade liv/i.test(app), "inga liv som tar slut");
ok(html.includes('lang="sv"') && html.includes('viewport-fit=cover'), "svenska och viewport-fit krävs");
ok(!/<a [^>]*href="http/.test(html), "inga länkar ut");

if (fel.length) { console.log("FEL:"); fel.forEach(f => console.log(" - " + f)); process.exit(1); }
console.log("OK: " + D.UPPGIFTER.length + " uppgifter, " + sagt.length + " röstade repliker, " +
  Object.keys(lines).length + " mp3, Lgr22-citat ordagranna.");
