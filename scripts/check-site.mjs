import { spawn } from "node:child_process";
import assert from "node:assert/strict";
const child=spawn(process.execPath,["node_modules/next/dist/bin/next","start","-H","127.0.0.1","-p","3100"],{stdio:"inherit",env:{...process.env,CODERA_ENABLE_INDEXING:"false"}});
const base="http://127.0.0.1:3100";
async function get(path){const r=await fetch(base+path);assert.equal(r.status,200,path);return await r.text()}
try{
 let ready=false;
 for(let i=0;i<60;i++){try{await get("/");ready=true;break}catch{await new Promise(r=>setTimeout(r,1000))}}
 assert(ready,"Production server did not become ready");
 const service=await get("/grodno/remont-kofemashin/");
 assert.match(service,/name="robots" content="noindex, follow"/i);
 assert.match(service,/application\/ld\+json/);
 assert.match(service,/codera-mobile-contact/);
 assert.match(service,/id="diagnostic-guide"/);
 assert.match(service,/id="maintenance-guide"/);
 assert.equal([...service.matchAll(/id="coffee-(strength|flow|manual-flow|tray|milk|capsule|maintenance|brew-unit)"/g)].length,8,"Expert diagnostic scenarios");
 assert.match(service,/Чем отличаются четыре вида обслуживания/);
 const coffeeArticles=["coffee-weak-watery","coffee-water-in-tray","coffee-no-flow","coffee-types-diagnostics","coffee-milk-no-foam"];
 for(const slug of coffeeArticles){const path="/poleznoe/"+slug+"/";assert(service.includes(`href="${path}"`),path+" linked from service");const html=await get(path);assert.match(html,/noindex/i);assert.match(html,/Документация производителей/);assert.match(html,/href="\/instrukcii\/kofemashiny\/"/);assert.match(html,/href="\/spravochnik\/kofemashiny\/"/);}
 const hub=await get("/spravochnik/kofemashiny/");
 assert.match(hub,/noindex/i);
 const links=[...new Set([...hub.matchAll(/href="(\/spravochnik\/kofemashiny\/[^"/]+\/)"/g)].map(x=>x[1]))];
 assert.equal(links.length,21,"Brand guides");
 let checked=0;
 for(const link of links){
  const html=await get(link);
  assert.match(html,/noindex/i);
  assert.match(html,/Особенности диагностики/);
  const errors=[...new Set([...html.matchAll(/href="(\/spravochnik\/kofemashiny\/[^"/]+\/[^"/]+\/)"/g)].map(x=>x[1]))];
  assert(errors.length,link);
  for(const error of errors){const detail=await get(error);assert.match(detail,/noindex/i);assert.match(detail,/Направление диагностики специалиста/);assert.match(detail,/Что можно уточнить без разборки/);checked++}
  const brandService=await get(link.replace("/spravochnik/kofemashiny/","/grodno/remont-kofemashin/"));assert.match(brandService,/noindex/i);assert.match(brandService,/Особенности диагностики/);
 }
 assert.equal(checked,112,"Diagnostic pages");
 assert.match(await get("/robots.txt"),/User-agent: \*/i);
 assert.doesNotMatch(await get("/sitemap.xml"),/<loc>/i);
 console.log("OK: service, 8 expert scenarios, 5 articles, 21 guides, 112 diagnostic records, 21 brand services, robots, sitemap.");
}finally{child.kill()}
