// Takes a screenshot of every live project listed in index.html and saves it to shots/<key>.jpg
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
const dir=path.resolve(__dirname,'..');
// Extra steps before the screenshot, per project key
const PREP={finance:async pg=>{await pg.click('.i18n-ov button[data-lang=pt]',{timeout:3000}).catch(()=>{});await pg.click('#guestBtn');await pg.waitForTimeout(6000);await pg.goto(new URL('contas.html',pg.url()).href);await pg.waitForTimeout(7000);await pg.evaluate(()=>{const el=[...document.querySelectorAll('header *,body *')].find(e=>e.children.length===0&&/@/.test(e.textContent));if(el)el.style.filter='blur(5px)'})},note:async pg=>{await pg.getByRole('button',{name:/convidado/i}).first().click();await pg.waitForTimeout(4000)}};const SITE='https://maintiagocanedoproject.vercel.app/';
(async()=>{const b=await chromium.launch();const pg0=await b.newPage();await pg0.goto('file://'+dir+'/index.html');
const list=await pg0.evaluate(()=>window.__cv.PROJ.filter(p=>p.u).map(p=>({k:p.ic||'finance',u:p.u})));await pg0.close();
for(const {k,u} of list){const url=/^https?:/.test(u)?u:SITE+u;const ctx=await b.newContext({viewport:{width:1280,height:800},deviceScaleFactor:1,locale:'pt-PT',colorScheme:'dark'});const pg=await ctx.newPage();
 let r=null;try{r=await pg.goto(url,{waitUntil:'networkidle',timeout:45000})}catch(e){console.log('slow',k,e.message)}
 if(r&&r.status()>=400){console.log('skip (kept existing image)',k,r.status());await ctx.close();continue}
 await pg.waitForTimeout(2500);if(PREP[k]){try{await PREP[k](pg)}catch(e){console.log('prep failed',k,e.message)}}
 await pg.screenshot({path:dir+'/shots/'+k+'.jpg',type:'jpeg',quality:72});console.log('ok',k);await ctx.close()}
await b.close()})();
