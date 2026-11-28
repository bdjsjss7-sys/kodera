import assert from "node:assert/strict";
import {readFileSync,existsSync} from "node:fs";
const read=p=>readFileSync(p,"utf8");
const data=read("src/lib/dishwasher.ts");
const groups=JSON.parse(data.match(/export const dishwasherErrors=([\s\S]*?);\nexport const dishwasherCare/)[1]);
const slug=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
const routes=read("src/lib/dishwasher-routes.ts");
const brands=JSON.parse(routes.match(/export const dishwasherBrands=(\[.*?\])\.map/)[1]);
const symptoms=JSON.parse(routes.match(/export const dishwasherSymptoms=(\[.*?\])\.map/)[1]);
const urls=new Set();
function add(p){assert(!urls.has(p),"Duplicate URL: "+p);urls.add(p)}
for(const b of brands)add("/grodno/remont-posudomoechnyh-mashin/brand/"+slug(b)+"/");
for(const s of symptoms)add("/grodno/remont-posudomoechnyh-mashin/neispravnosti/"+s[0]+"/");
add("/spravochnik/posudomoechnye-mashiny/");
for(const b of groups){assert(brands.includes(b.brand));add("/spravochnik/posudomoechnye-mashiny/"+slug(b.brand)+"/");for(const e of b.entries){for(const k of ["code","title","cause","action","diagnosis","model","source"])assert(e[k]?.trim(),b.brand+" "+e.code+" missing "+k);assert.equal(new URL(e.source).protocol,"https:");add("/spravochnik/posudomoechnye-mashiny/"+slug(b.brand)+"/"+slug(e.code)+"/")}}
const page=read("src/app/grodno/remont-posudomoechnyh-mashin/page.tsx");
const ids=[...page.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);assert.equal(ids.length,new Set(ids).size);
for(const m of page.matchAll(/href="#([^"]+)"/g))assert(ids.includes(m[1]),"Broken anchor: "+m[1]);
assert.equal((page.match(/<h1>/g)||[]).length,1);
assert(existsSync("public/codera-dishwasher-hero.webp"));
assert(routes.includes("dishwasherPublishedPaths:string[]=[]"),"Review secondary page index allowlist before publishing");
console.log(JSON.stringify({secondaryRoutes:urls.size,brands:brands.length,groups:groups.length,errors:groups.reduce((n,b)=>n+b.entries.length,0),uniqueCauses:new Set(groups.flatMap(b=>b.entries.map(e=>e.cause))).size,brokenAnchors:0,duplicateRoutes:0,editorialReview:"Required; structural validation is not manufacturer verification"},null,2));
