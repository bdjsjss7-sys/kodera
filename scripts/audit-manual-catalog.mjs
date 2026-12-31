import assert from "node:assert/strict";
import {registerHooks} from "node:module";
import {existsSync} from "node:fs";
import {fileURLToPath,pathToFileURL} from "node:url";
import {resolve,dirname,extname} from "node:path";
// Standalone read-only audit of data modules; Node 22.15+ supports synchronous hooks.
// Resolve the same local TypeScript aliases as the application without changing its sources.
const root=resolve(dirname(fileURLToPath(import.meta.url)),"..");
registerHooks({resolve(specifier,context,next){
 if(specifier.startsWith("@/")||specifier.startsWith(".")){
  const p=specifier.startsWith("@/")?resolve(root,"src",specifier.slice(2)):resolve(dirname(fileURLToPath(context.parentURL)),specifier);
  const candidate=existsSync(p)&&extname(p)?p:p+".ts";
  if(existsSync(candidate))return next(pathToFileURL(candidate).href,context);
 }return next(specifier,context);
}});
const {manuals,manualCategories,manualPath,manualKey,getManualCounts}=await import("../src/lib/manual-library.ts");
const {remainingCatalogs,getLibraryOverview}=await import("../src/lib/catalog-overview.ts");
const {rangeManualModels,rangeManualExact,rangeEnglishManuals}=await import("../src/lib/range-manuals.ts");
const {inductionModels,inductionEnglishManuals}=await import("../src/lib/induction-manuals.ts");
const {coffeeManualCatalog}=await import("../src/lib/coffee-manual-catalog.ts");
const {rangeHoodModels}=await import("../src/lib/range-hood-catalog.ts");
const {refrigeratorModels}=await import("../src/lib/refrigerator-catalog.ts");
const {microwaveModels}=await import("../src/lib/microwave-catalog.ts");
const key=m=>manualKey(m.brand)+":"+manualKey(m.model);
function unique(label,rows,getKey=key){const keys=rows.map(getKey);assert.equal(new Set(keys).size,keys.length,label+" duplicate keys");}
function checkUrl(raw,label){if(raw===undefined)return;assert.equal(typeof raw,"string",label);assert(raw===raw.trim()&&raw.length>0,label+" whitespace");assert(["https:","http:"].includes(new URL(raw).protocol),label+" scheme");}
unique("manual routes",manuals,manualPath);
const categoryIds=new Set(manualCategories.map(c=>c[0]));
for(const m of manuals){assert(categoryIds.has(m.category),m.key);assert(m.brand.trim()&&m.model.trim()&&m.key.trim(),m.key);for(const field of ["source","catalog","exact","english","russianLookup"])checkUrl(m[field],m.key+":"+field);}
for(const [label,rows] of [["coffee",coffeeManualCatalog],["range",rangeManualModels],["induction",inductionModels]])unique(label,rows);
// Specialized catalogs preserve intentional regional variants; compare actual exact model identifiers.
for(const [label,rows] of [["hood",rangeHoodModels],["refrigerator",refrigeratorModels],["microwave",microwaveModels],...remainingCatalogs.map(c=>[c.title,c.models])]){
 unique(label,rows,m=>JSON.stringify([m.brand,m.model]));
 for(const m of rows){checkUrl(m.source,label+" "+m.model);checkUrl(typeof m.manual==="string"?m.manual:m.manual?.url,label+" "+m.model+" manual");}
}
for(const [category,field,rows] of [["range","exact",rangeManualExact],["range","english",rangeEnglishManuals],["induction","english",inductionEnglishManuals]])for(const e of rows)assert(manuals.some(m=>m.category===category&&key(m)===key(e)&&m[field]===e.url),category+" orphan "+e.model);
const lookups=manuals.filter(m=>m.russianLookup);
for(const [brand,model] of [["Zanussi","ZDLN5531"],["Zanussi","ZDLN2621"],["Dreame","D9 Max Gen 2"]]){const m=lookups.find(m=>m.brand===brand&&m.model===model);assert(m&&!m.exact,brand+" "+model);}
const xiaomi=manuals.find(m=>m.brand==="Xiaomi"&&m.model==="Mi Robot Vacuum");assert(xiaomi?.source&&!xiaomi.exact);
const counts=getManualCounts(manuals),overview=getLibraryOverview();
assert.equal(counts.models,manuals.length);
assert.equal(counts.russianLookupModels,lookups.length);
assert(counts.documentedModels<=counts.models);
assert.equal(overview.categories,15);
assert.equal(overview.catalogEntries,manuals.filter(m=>!["rangeHood","refrigerator","microwave"].includes(m.category)).length+rangeHoodModels.length+refrigeratorModels.length+microwaveModels.length+remainingCatalogs.reduce((sum,c)=>sum+c.models.length,0));
const {packDirectoryRow,unpackDirectoryRow}=await import("../src/lib/manual-directory-payload.ts");
const directoryRows=manuals.map(m=>({category:m.category,brand:m.brand,model:m.model,href:manualPath(m),exact:Boolean(m.exact),russianLookup:Boolean(m.russianLookup),english:Boolean(m.english),catalog:Boolean(m.catalog),source:Boolean(m.source)}));
const packed=directoryRows.map(packDirectoryRow);
assert.deepEqual(packed.map(unpackDirectoryRow),directoryRows,"Lossless directory serialization");
const directoryPayload={beforeBytes:Buffer.byteLength(JSON.stringify(directoryRows)),afterBytes:Buffer.byteLength(JSON.stringify(packed))};
assert(directoryPayload.afterBytes<directoryPayload.beforeBytes*0.7,"Directory JSON payload should shrink by at least 30%");
console.log(JSON.stringify({counts,overview,directoryPayload,duplicateManualRoutes:0,verifiedSourceMappings:rangeManualExact.length+rangeEnglishManuals.length+inductionEnglishManuals.length},null,2));
