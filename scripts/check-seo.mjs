import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { spawn } from "node:child_process";
import { pathToFileURL } from "node:url";

const site="https://www.kodera.pro";
const indexed=["/","remont-kofemashin","remont-stiralnyh-mashin","remont-posudomoechnyh-mashin","remont-sushilnyh-mashin","remont-robotov-pylesosov","remont-pylesosov"].map(s=>s==="/"?s:"/grodno/"+s+"/");
const preview=["remont-duhovyh-shkafov","remont-varochnyh-paneley","remont-elektroplit","remont-gazovyh-plit","remont-vytyazhek","remont-holodilnikov","remont-mikrovolnovok","remont-parogeneratorov","remont-kondicionerov","remont-vodonagrevateley","uslugi-santehnika","uslugi-elektrika"].map(s=>"/grodno/"+s+"/");
const socialPaths=new Set(["/","/instrukcii/","/poleznoe/","/instrukcii/kofemashiny/","/poleznoe/coffee-beans-and-ground-coffee/",...indexed,...preview.filter(p=>/duhovyh|varochnyh|elektroplit|gazovyh/.test(p))]);
function tags(html,tag){return [...html.matchAll(new RegExp("<"+tag+"\\b[^>]*>","gi"))].map(m=>Object.fromEntries([...m[0].matchAll(/([\w:-]+)="([^"]*)"/g)].map(a=>[a[1],a[2]])));}
function meta(html,key){return tags(html,"meta").filter(t=>t.name===key||t.property===key).map(t=>t.content);}
async function responseText(base,path){const r=await fetch(base+path,{redirect:"manual"});assert.equal(r.status,200,path);return r.text();}
export async function auditSeo(base, enabled){
 const manifest=JSON.parse(await readFile(".next/prerender-manifest.json","utf8"));
 const routes=Object.keys(manifest.routes).map(p=>p==="/"?p:p.replace(/\/$/,"")+"/");
 const categoryPaths=routes.filter(p=>/^\/instrukcii\/[^/]+\/$/.test(p));
 const paths=[...new Set([...indexed,...preview,"/privacy/","/poleznoe/","/poleznoe/coffee-beans-and-ground-coffee/","/instrukcii/",...categoryPaths,"/instrukcii/roboty-pylesosy/robot-dreame-d9maxgen2/","/spravochnik/kofemashiny/","/spravochnik/posudomoechnye-mashiny/"])];
 const titles=new Set();let schemas=0;const footerLinks=["/#services","/instrukcii/","/poleznoe/","/privacy/"];
 const documents=[];
 for(const path of paths){
  const html=await responseText(base,path);
  const title=html.match(/<title>([^<]+)<\/title>/i)?.[1];
  assert(title&&!titles.has(title),path+" duplicate or missing title");titles.add(title);
  assert(meta(html,"description").length===1&&meta(html,"description")[0].trim(),path+" description");
  assert.deepEqual(tags(html,"link").filter(t=>t.rel==="canonical").map(t=>t.href),[site+path],path+" canonical");
  const robots=meta(html,"robots");assert.equal(robots.length,1,path+" robots");
  assert.equal(!/\bnoindex\b/i.test(robots[0]),enabled&&indexed.includes(path),path+" indexing policy");
  const footer=html.match(/<footer class="site-legal-footer">[\s\S]*?<\/footer>/)?.[0];
  assert(footer&&footerLinks.every(href=>footer.includes('href="'+href+'"')),path+" shared navigation/privacy");
  for(const [,raw] of html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)){
   const data=JSON.parse(raw);assert(data["@context"],path+" JSON-LD context");schemas++;
  }
  if(socialPaths.has(path)){
   assert.equal(meta(html,"og:url")[0],site+path,path+" OG URL");
   for(const key of ["og:title","og:description","og:image","twitter:card","twitter:image"])assert(meta(html,key)[0],path+" "+key);
   assert(meta(html,"og:image")[0].startsWith(site+"/"),path+" OG image");
  }
  documents.push({path,htmlBytes:Buffer.byteLength(html),noindex:/\bnoindex\b/i.test(robots[0])});
 }
 const sitemap=await responseText(base,"/sitemap.xml");
 assert.deepEqual([...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1]).sort(),(enabled?indexed.map(p=>site+p):[]).sort(),"Exact approved sitemap");
 const robots=await responseText(base,"/robots.txt");
 assert.match(robots,/User-agent: \*/i);
 assert.equal(robots.includes("Sitemap: "+site+"/sitemap.xml"),enabled,"robots sitemap");
 console.log(JSON.stringify({enabled,paths:paths.length,schemas,sitemapEntries:enabled?indexed.length:0,documents}));
}
if(import.meta.url===pathToFileURL(process.argv[1]||"").href){
 const enabled=process.argv.includes("--indexing");
 const base="http://127.0.0.1:3116";
 const child=spawn(process.execPath,["node_modules/next/dist/bin/next","start","-H","127.0.0.1","-p","3116"],{stdio:"inherit",env:{...process.env,CODERA_ENABLE_INDEXING:String(enabled)}});
 try{let ready=false;for(let i=0;i<60;i++){try{if((await fetch(base)).ok){ready=true;break;}}catch{}await new Promise(r=>setTimeout(r,500));}assert(ready,"SEO server");await auditSeo(base,enabled);}finally{child.kill();}
}
