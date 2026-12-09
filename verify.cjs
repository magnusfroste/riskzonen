#!/usr/bin/env node
/* verify.cjs – statiska kontroller av Riskzonen. Kör: node verify.cjs */
const fs = require("fs"), path = require("path");
let fel = 0, ok = 0;
const P = (f) => path.join(__dirname, "public", f);
function koll(namn, villkor, extra) {
  if (villkor) { ok++; } else { fel++; console.log("FEL:", namn, extra === undefined ? "" : extra); }
}

global.window = {};
require(P("data.js"));
const D = window.TS;
const app = fs.readFileSync(P("app.js"), "utf8");
const html = fs.readFileSync(P("index.html"), "utf8");
const css = fs.readFileSync(P("styles.css"), "utf8");

koll("15 uppgifter", D.UPPGIFTER.length === 15, D.UPPGIFTER.length);
const perNiva = [1, 2, 3].map((n) => D.UPPGIFTER.filter((u) => u.niva === n).length);
koll("5 per nivå", perNiva.every((n) => n === 5), perNiva.join(","));
D.UPPGIFTER.forEach((u, i) => {
  koll("3 alternativ #" + i, u.alt.length === 3);
  koll("unika alternativ #" + i, new Set(u.alt).size === 3);
  koll("rätt index #" + i, Number.isInteger(u.r) && u.r >= 0 && u.r < 3, u.r);
  koll("förklaring #" + i, typeof u.forklaring === "string" && u.forklaring.length > 25);
  koll("fråga #" + i, typeof u.fraga === "string" && u.fraga.length > 10);
  koll("scen #" + i, u.scen && u.scen.typ === "plats" && ["jordskalv","vulkan","flod","cyklon","torka"].includes(u.scen.namn));
});
koll("alla fem platser används", new Set(D.UPPGIFTER.map((u) => u.scen.namn)).size === 5);

koll("ingen talsyntes i app.js", !/speechSynthesis/.test(app));
koll("ingen talsyntes i index.html", !/speechSynthesis/.test(html));
koll("rosten används", /__rost/.test(app));

koll("lang=sv", /<html lang="sv"/.test(html));
koll("viewport-fit", /viewport-fit=cover/.test(html));
koll("manifest", /site\.webmanifest/.test(html));
koll("canonical", /rel="canonical"/.test(html));
koll("og:image", /og:image/.test(html));
koll("kotten.js", /skolappar\.org\/kotten\.js/.test(html));
koll("version", /skolappar:version/.test(html));
koll("uppdaterad", /skolappar:updated/.test(html));
koll("vuxenruta", /För dig som är vuxen/.test(html));
koll("lgr22-punkt", /GE\.7-9\.1\.2/.test(html));
koll("kotten-meta", /skolappar:kotten/.test(html));

/* ljud */
const ljud = path.join(__dirname, "public", "ljud");
const rader = [];
const källor = [D.NIVAER.map((n) => n.intro), D.UPPGIFTER.map((u) => u.fraga),
  D.UPPGIFTER.map((u) => D.RATT + " " + u.forklaring),
  [D.FEL1, D.FEL2, D.NIVA_KLAR, D.ALLA_KLARA, D.ALLA_KLARA + " " + D.SLUT_RAD]].flat();
const unika = [...new Set(källor)];
let mapp = {};
if (fs.existsSync(path.join(ljud, "lines.js"))) {
  const sand = { window: {} };
  new Function("window", fs.readFileSync(path.join(ljud, "lines.js"), "utf8"))(sand.window);
  mapp = sand.window.__ROST || {};
}
const saknas = unika.filter((t) => !mapp[t] || !fs.existsSync(path.join(ljud, mapp[t] + ".mp3")));
koll("varje replik har mp3 (" + unika.length + ")", saknas.length === 0, saknas.slice(0, 3));
koll("mp3-filer finns", fs.existsSync(ljud) && fs.readdirSync(ljud).filter((f) => f.endsWith(".mp3")).length >= unika.length);

/* färger/layout */
koll("prefers-reduced-motion", /prefers-reduced-motion/.test(css));
koll("touch-action", /touch-action:manipulation/.test(css));
koll("[hidden] vinner", /\[hidden\]\{display:none!important;\}/.test(css));

console.log(ok + " ok, " + fel + " fel");
process.exit(fel ? 1 : 0);
