// Builds cv/Tiago-Canedo-CV-{PT,EN,DE}.pdf from the data in index.html.
// Run from the repo root: node tools/make-cv-pdf.js  (needs Playwright + Chromium)
const {chromium}=require('playwright');const path=require('path');const dir=path.resolve(__dirname,'..');
(async()=>{const b=await chromium.launch();
for(const L of ['pt','en','de']){const pg=await b.newPage();await pg.addInitScript(l=>{try{localStorage.setItem('lang',l)}catch(e){}},L);
await pg.goto('file://'+dir+'/index.html');await pg.waitForTimeout(800);
await pg.evaluate(L=>{const {T,JOBS,EDU,CERTS,PROJ,HARD,SOFT,LANGS,TAG,M,fmt,esc}=window.__cv;const t=T[L],e=esc;
const H={pt:{exp:"Experiência",edu:"Formação",cert:"Certificados e workshops",proj:"Projetos (desenvolvidos com AI)",skills:"Competências técnicas",soft:"Competências pessoais",langs:"Línguas",contact:"Contacto",site:"CV online"},
en:{exp:"Experience",edu:"Education",cert:"Certificates & workshops",proj:"Projects (built with AI)",skills:"Technical skills",soft:"Soft skills",langs:"Languages",contact:"Contact",site:"Online CV"},
de:{exp:"Berufserfahrung",edu:"Ausbildung",cert:"Zertifikate & Workshops",proj:"Projekte (mit KI entwickelt)",skills:"Technische Kompetenzen",soft:"Persönliche Kompetenzen",langs:"Sprachen",contact:"Kontakt",site:"Online-Lebenslauf"}}[L];
const rng=(s,en)=>fmt(s,L)+" – "+fmt(en,L);
const host=u=>/^https?:/.test(u)?u.replace(/^https?:\/\//,"").replace(/\/(index\.html)?(#.*)?$/,""):"maintiagocanedoproject.vercel.app/"+u.split("/")[0];
const jobs=JOBS.map(j=>`<div class="it"><div class="ih"><b>${e(j.t.en)}</b><span>${e(rng(j.s,j.e))}</span></div><div class="org">${e(j.co==="LSDM"?"London School of Design and Marketing":j.co)}${j.org?" · "+e(j.org):""}</div><ul>${j.b[L].map(x=>`<li>${e(x)}</li>`).join("")}</ul><div class="tl">${e(j.tools.join(" · "))}</div></div>`).join("");
const edu=EDU.slice().sort((a,b)=>M(b.s)-M(a.s)).map(x=>`<div class="it"><div class="ih"><b>${e(x.t[L])}</b><span>${e(rng(x.s,x.e))}</span></div><div class="org">${e(x.o)}</div><p>${e(x.d[L])}</p></div>`).join("");
const certs=CERTS.slice().reverse().map(c=>`<li><b>${e(c.n)}</b> · ${e(c.i)}, ${c.y}</li>`).join("");
const proj=PROJ.filter(p=>p.u).map(p=>`<li><b>${e(p.t[L])}</b> <span class="u">${e(host(p.u))}</span><br>${e(p.d[L].split(/(?<=\.)\s/)[0])}</li>`).join("");
const chips=a=>a.map(x=>`<span>${e(x)}</span>`).join("");
const langs=LANGS.map(([k,lv,p])=>`<div class="lg"><span>${e(t.lang[k])}</span><em>${e(t.lv[lv]||lv)}</em><i><u style="width:${p}%"></u></i></div>`).join("");
const age=document.getElementById("age").textContent;
document.documentElement.lang=L;
document.head.innerHTML=`<meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@300;500;600&family=Inter:wght@400;500;600&display=swap" rel="stylesheet"><style>
@page{size:A4;margin:0}*{box-sizing:border-box}body{margin:0;font:9pt/1.42 Inter,sans-serif;color:#22172a;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.pg{display:grid;grid-template-columns:62mm 1fr;min-height:297mm}
aside{background:#1a0f1f;color:#efe6f3;padding:12mm 7mm 10mm 9mm}
aside img{width:36mm;height:36mm;border-radius:50%;object-fit:cover;filter:grayscale(1);box-shadow:0 0 0 2.5pt #1a0f1f,0 0 0 3.3pt #ff8fa3;display:block;margin:0 auto 6mm}
aside h3{font:600 8pt Inter;letter-spacing:.14em;text-transform:uppercase;color:#ff8fa3;margin:6mm 0 2.5mm}
aside p{margin:0 0 1.6mm;overflow-wrap:anywhere}aside p a{font-size:7.8pt}aside a{color:#fff;text-decoration:none}
.ch{display:flex;flex-wrap:wrap;gap:1.4mm}.ch span{border:.6pt solid #5b4563;border-radius:20pt;padding:.6mm 2.2mm;font-size:7.6pt;color:#e4d6ea}
.lg{display:grid;grid-template-columns:1fr auto;gap:.8mm 2mm;margin-bottom:2.2mm}.lg em{font-style:normal;color:#c9b8d4;font-size:8pt}.lg i{grid-column:1/-1;height:3pt;background:#3d2a45;border-radius:3pt}.lg u{display:block;height:100%;background:#ff8fa3;border-radius:3pt}
main{padding:12mm 11mm 10mm 10mm;-webkit-box-decoration-break:clone;box-decoration-break:clone}aside{-webkit-box-decoration-break:clone;box-decoration-break:clone}
h1{font:300 28pt/1 "Inter Tight";letter-spacing:-.03em;margin:0}.tag{color:#7d6589;font-size:8.6pt;margin:2.5mm 0 3mm}.tag b{color:#c2185b;font-weight:500}
.ab{margin:0 0 2mm;font-size:9.2pt}
h2{font:600 11pt "Inter Tight";color:#1a0f1f;margin:5mm 0 2.5mm;padding-bottom:1.2mm;border-bottom:1.2pt solid #ff8fa3;letter-spacing:-.01em}
.it{margin-bottom:3mm;break-inside:avoid}.ih{display:flex;justify-content:space-between;gap:4mm;align-items:baseline}.ih b{font-size:9.6pt;color:#1a0f1f}.ih span{color:#c2185b;font-size:8pt;white-space:nowrap}
.org{color:#6b5876;font-size:8.4pt;margin:.3mm 0 1mm}ul{margin:0;padding-left:4mm}li{margin:.4mm 0}p{margin:0}.tl{color:#8a7795;font-size:7.6pt;margin-top:1mm}
ul.pl{list-style:none;padding:0}ul.pl li{margin:0 0 1.8mm;break-inside:avoid}.u{color:#c2185b;font-size:7.8pt}
ul.cl{columns:2;column-gap:6mm;padding-left:3.5mm}ul.cl li{break-inside:avoid}
</style>`;
document.body.innerHTML=`<div class="pg"><aside><img src="photo.webp" alt="">
<h3>${H.contact}</h3><p>Esmoriz, Aveiro, Portugal</p><p>${e(age)}</p><p><a href="mailto:tiagomachadocanedo@gmail.com">tiagomachadocanedo@gmail.com</a></p><p><a href="https://www.linkedin.com/in/tiago-canedo-4309731b4/">linkedin.com/in/tiago-canedo-4309731b4</a></p><p><a href="https://github.com/19SanIker95">github.com/19SanIker95</a></p><p><a href="https://maintiagocanedoproject.vercel.app">${H.site}: maintiagocanedoproject.vercel.app</a></p>
<h3>${H.langs}</h3>${langs}
<h3>${H.skills}</h3><div class="ch">${chips(HARD)}</div>
<h3>${H.soft}</h3><div class="ch">${chips(SOFT[L])}</div>
</aside><main><h1>Tiago Canedo</h1><div class="tag">${TAG.map((x,i)=>i?e(x):`<b>${e(x)}</b>`).join(" | ")}</div><p class="ab">${e(t.about)}</p>
<h2>${H.exp}</h2>${jobs}<h2>${H.edu}</h2>${edu}<h2>${H.cert}</h2><ul class="cl">${certs}</ul><h2>${H.proj}</h2><ul class="pl">${proj}</ul></main></div>`;},L);
await pg.waitForTimeout(1200);await pg.pdf({path:dir+'/cv/Tiago-Canedo-CV-'+L.toUpperCase()+'.pdf',preferCSSPageSize:true,printBackground:true});await pg.close()}
await b.close()})();
