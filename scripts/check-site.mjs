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
 const hub=await get("/spravochnik/kofemashiny/");
 assert.match(hub,/noindex/i);
 const links=[...new Set([...hub.matchAll(/href="(\/spravochnik\/kofemashiny\/[^"/]+\/)"/g)].map(x=>x[1]))];
 assert.equal(links.length,21,"Brand guides");
 let checked=0;
 for(const link of links){
  const html=await get(link);
  assert.match(html,/noindex/i);
  const errors=[...new Set([...html.matchAll(/href="(\/spravochnik\/kofemashiny\/[^"/]+\/[^"/]+\/)"/g)].map(x=>x[1]))];
  assert(errors.length,link);
  for(const error of errors){assert.match(await get(error),/noindex/i);checked++}
  assert.match(await get(link.replace("/spravochnik/kofemashiny/","/grodno/remont-kofemashin/")),/noindex/i)
 }
 assert.equal(checked,112,"Diagnostic pages");
 assert.match(await get("/robots.txt"),/User-agent: \*/i);
 assert.doesNotMatch(await get("/sitemap.xml"),/<loc>/i);
 console.log("OK: service, 21 guides, 112 diagnostic records, 21 brand services, robots, sitemap.");
}finally{child.kill()}
