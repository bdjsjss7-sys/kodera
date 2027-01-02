import { spawn, spawnSync } from "node:child_process";
import assert from "node:assert/strict";
import {auditSeo} from "./check-seo.mjs";
const safety=spawnSync(process.execPath,["scripts/check-lead-safety.mjs"],{encoding:"utf8"});assert.equal(safety.status,0,safety.stderr||"Offline lead safety");console.log(safety.stdout);
const catalogAudit=spawnSync(process.execPath,["scripts/audit-manual-catalog.mjs"],{encoding:"utf8"});
assert.equal(catalogAudit.status,0,catalogAudit.stderr||"Catalog structure and source mapping audit");
console.log(catalogAudit.stdout);
const catalogReport=JSON.parse(catalogAudit.stdout);
const child=spawn(process.execPath,["node_modules/next/dist/bin/next","start","-H","127.0.0.1","-p","3100"],{stdio:"inherit",env:{...process.env,CODERA_ENABLE_INDEXING:"false",CODERA_LEADS_ENABLED:"false"}});
const base="http://127.0.0.1:3100";
async function get(path){const r=await fetch(base+path);assert.equal(r.status,200,path);return await r.text()}
try{
 let ready=false;
 for(let i=0;i<60;i++){try{await get("/");ready=true;break}catch{await new Promise(r=>setTimeout(r,1000))}}
 assert(ready,"Production server did not become ready");
 await auditSeo(base,false);
 const leadStatus=await fetch(base+"/api/leads/");assert.equal(leadStatus.status,200);assert.deepEqual(await leadStatus.json(),{available:false});assert.match(leadStatus.headers.get("cache-control"),/no-store/);assert.match(leadStatus.headers.get("x-robots-tag"),/noindex/);
 const disabledPost=await fetch(base+"/api/leads/",{method:"POST",headers:{"content-type":"application/json"},body:"{}"});assert.equal(disabledPost.status,503);assert.deepEqual(await disabledPost.json(),{accepted:false,code:"unavailable"});console.log("OK: disabled local lead endpoint; no external delivery.");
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

// Stage 3: confirm rendered expert content, article links and retained diagnostic addresses.
 const robotService="/grodno/remont-robotov-pylesosov/", vacuumService="/grodno/remont-pylesosov/";
 const robotHtml=await get(robotService), vacuumHtml=await get(vacuumService);
 const illustratedRobotCards=new Set(Array.from(robotHtml.matchAll(/%2Frobot-service-cards%2F([a-z]+)\.webp/g),match=>match[1]));
 assert.deepEqual([...illustratedRobotCards].sort(),["battery","brushes","diagnosis","filter","intake","sensors","software","tanks","testing"]);

 for(const [html,count,prefix] of [[robotHtml,8,"robot"],[vacuumHtml,6,"vacuum"]]){
  assert.match(html,/id="expert-guide"/);assert.match(html,/Что сообщить мастеру/);
  const marker=new RegExp('id="'+prefix+'-(map|dock|power|air|empty|mop|tray|dry|pulse|runtime|brush|dust|tank|wet)"','g');
  assert.equal([...html.matchAll(marker)].length,count,"Expert scenario count");
 }
 for(const [slug,html,servicePath] of [["robot-map-vs-navigation",robotHtml,robotService],["robot-dock-troubleshooting",robotHtml,robotService],["robot-station-water-and-dust",robotHtml,robotService],["vacuum-stops-during-cleaning",vacuumHtml,vacuumService],["wet-vacuum-water-flow",vacuumHtml,vacuumService]]){
  const path="/poleznoe/"+slug+"/";assert(html.includes('href="'+path+'"'),"Missing service link "+path);
  const article=await get(path);assert.match(article,/noindex/i);assert.match(article,/Документация производителей/);assert(article.includes('href="'+servicePath+'#expert-guide"'));
 }
 const robotData=await import("../src/lib/robot-data.ts");
 const vacuumData=await import("../src/lib/vacuum-data.ts");
 const robotSlug=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
 let robotChecked=0;
 for(const g of robotData.robotErrors)for(const e of g.entries){const detail=await get("/spravochnik/roboty-pylesosy/"+robotSlug(g.brand)+"/"+e.id+"/");assert.match(detail,/noindex/i);assert.match(detail,/Безопасность:/);robotChecked++}
 assert.equal(robotChecked,156);
 for(const g of robotData.robotFaultGroups){const detail=await get(robotService+"diagnostika/"+g.id+"/");assert.match(detail,/noindex/i);assert.match(detail,/Направление проверки/);}
 for(const e of vacuumData.vacuumEntries){const detail=await get(vacuumService+"diagnostika/"+e.id+"/");assert.match(detail,/noindex/i);assert.match(detail,/Безопасность:/);}
 assert.equal(vacuumData.vacuumEntries.length,49);
 for(const b of ["Roborock","Dreame","Xiaomi","Ecovacs","iRobot","Polaris","Samsung","Lydsto","Viomi","Midea","Roidmi","Eufy","Yeedi","360","ILIFE","Hobot","Kitfort","Tefal"]){const detail=await get(robotService+"brand/"+robotSlug(b)+"/");assert.match(detail,/noindex/i);assert(detail.includes(robotService+"#expert-guide"));}
 for(const b of ["Dyson","Dreame","Samsung","LG","Tineco","Xiaomi","Bosch","Philips","Polaris","Karcher","Thomas","Rowenta","Miele","Electrolux","Bissell","Deerma","Kitfort","Jimmy"]){const detail=await get(vacuumService+"brand/"+b.toLowerCase()+"/");assert.match(detail,/noindex/i);assert(detail.includes(vacuumService+"#expert-guide"));}
 console.log("OK: 14 cleaner scenarios, 5 articles, 156 robot codes, 6 robot fault groups, 49 vacuum diagnostics, 36 brand services.");

 // Stage 4: diagnostics, article cross-links and retained PММ routes.
 const {washerExpertScenarios,dryerExpertScenarios}=await import("../src/lib/expert-content/laundry-data.ts");
 const {dishwasherExpertScenarios}=await import("../src/lib/expert-content/dishwasher-data.ts");
 const {laundryExpertArticles}=await import("../src/lib/expert-content/laundry-articles.ts");
 const {dishwasherExpertArticles}=await import("../src/lib/expert-content/dishwasher-articles.ts");
 const cycleArticles=[...laundryExpertArticles,...dishwasherExpertArticles];
 assert.equal(cycleArticles.length,7);
 assert.equal(new Set(cycleArticles.map(x=>x.slug)).size,7);
 for(const [kind,route,manual,scenarios,count] of [
 ["washer","stiralnyh","stiralnye",washerExpertScenarios,7],
 ["dryer","sushilnyh","sushilnye",dryerExpertScenarios,7],
 ["dishwasher","posudomoechnyh","posudomoechnye",dishwasherExpertScenarios,8]]){
  const servicePath="/grodno/remont-"+route+"-mashin/", manualPath="/instrukcii/"+manual+"-mashiny/";
  const html=await get(servicePath);
  assert.match(html,/id="expert-guide"/);assert.match(html,/Что сообщить мастеру/);
  assert.equal(scenarios.length,count);assert.equal(new Set(scenarios.map(s=>s.id)).size,count);
  assert(html.includes('href="'+manualPath+'"'));await get(manualPath);
  for(const s of scenarios){assert(html.includes('id="'+s.id+'"'),s.id);assert.ok(s.sources.length);assert(cycleArticles.some(a=>a.slug===s.article&&a.category===kind));}
  for(const a of cycleArticles.filter(x=>x.category===kind)){const path="/poleznoe/"+a.slug+"/";assert(html.includes('href="'+path+'"'));const article=await get(path);assert.match(article,/noindex/i);assert.match(article,/Документация производителей/);assert(article.includes('href="'+servicePath+'#expert-guide"'));assert(article.includes('href="'+manualPath+'"'));}
 }
 const dwService="/grodno/remont-posudomoechnyh-mashin/",dwGuide="/spravochnik/posudomoechnye-mashiny/";
 const dwHub=await get(dwGuide),dwHtml=await get(dwService);
 const collect=(html,prefix)=>[...new Set([...html.matchAll(/href="([^"]+)"/g)].map(x=>x[1]).filter(x=>x.startsWith(prefix)))];
 const groups=collect(dwHub,dwGuide).filter(x=>x.slice(dwGuide.length).split("/").filter(Boolean).length===1);
 assert.equal(groups.length,15);
 let dwCodes=0;
 for(const group of groups){const html=await get(group);assert.match(html,/Безопасность:/);for(const path of collect(html,group).filter(x=>x.slice(group.length).split("/").filter(Boolean).length===1)){const error=await get(path);assert.match(error,/noindex/i);assert.match(error,/Направление диагностики специалиста/);dwCodes++;}}
 assert.equal(dwCodes,128);
 for(const [prefix,count] of [[dwService+"brand/",21],[dwService+"neispravnosti/",8]]){const links=collect(dwHtml,prefix);assert.equal(links.length,count);for(const path of links){const html=await get(path);assert.match(html,/noindex/i);assert.match(html,/Безопасность:/);assert(html.includes(dwService+"#expert-guide"));}}
 console.log("OK: 22 cycle scenarios, 7 articles, 128 dishwasher codes, 21 brands and 8 symptoms.");
 const kitchenRoutes=["remont-duhovyh-shkafov","remont-varochnyh-paneley","remont-elektroplit","remont-gazovyh-plit","remont-vytyazhek","remont-varochnyh-paneley/indukcionnye","remont-varochnyh-paneley/elektricheskie","remont-varochnyh-paneley/gazovye"];
 for(const route of kitchenRoutes){const html=await get("/grodno/"+route+"/");assert.match(html,/id="expert-guide"/);assert.match(html,/Что сообщить мастеру/);assert.match(html,/noindex/i);if(route.includes("gazovy"))assert.match(html,/href="tel:104"/);}
 for(const [slug,route] of [["oven-heat-modes","remont-duhovyh-shkafov"],["oven-clock-cooling","remont-duhovyh-shkafov"],["hob-power-sharing","remont-varochnyh-paneley"],["hob-auto-stop-noise","remont-varochnyh-paneley"],["hob-radiant-cycling","remont-varochnyh-paneley"],["range-clock-controls","remont-elektroplit"],["range-radiant-vs-fault","remont-elektroplit"],["range-cooling-vs-convection","remont-elektroplit"],["gas-safe-use","remont-gazovyh-plit"],["gas-ignition-install","remont-gazovyh-plit"],["vytyazhka-avtomatika-hob2hood","remont-vytyazhek"],["vytyazhka-shum-i-ostanovka","remont-vytyazhek"]]){const article=await get("/poleznoe/"+slug+"/");assert.match(article,/noindex/i);assert.match(article,/Документация производителей/);assert(article.includes('href="/grodno/'+route+'/#expert-guide"'));if(route==="remont-gazovyh-plit")assert.match(article,/href="tel:104"/);}
 const gasMain=await get("/grodno/remont-gazovyh-plit/");assert.match(gasMain,/gas-freestanding\.webp/);assert.match(gasMain,/id="safety"/);
 const gasSmell=await get("/grodno/remont-gazovyh-plit/diagnostika/smell/");assert.match(gasSmell,/href="tel:104"/);assert.doesNotMatch(gasSmell,/Связаться с Codera по электрической части/);
 const remainingGroups=[["holodilnikov","holodilniki","holodilniki",["holodilnik-poterya-holoda-produkty","holodilnik-klimaticheskiy-klass-i-ustanovka"]],["mikrovolnovok","mikrovolnovye-pechi","mikrovolnovye-pechi",["mikrovolnovka-posuda-i-rezhimy","mikrovolnovka-dvertsa-i-bezopasnost"]],["parogeneratorov","parogeneratory","parogeneratory",["parogenerator-kondensat-i-kapli","parogenerator-pyatna-i-uhod"]],["kondicionerov","kondicionery","kondicionery",["kondicioner-kondensat-i-dozhd","mobilnyy-kondicioner-teplo-i-voda"]],["vodonagrevateley","vodonagrevateli","vodonagrevateli",["vodonagrevatel-zapas-i-protok","vodonagrevatel-posle-otklyucheniya-vody"]]];
 for(const [route,manual,guide,slugs] of remainingGroups){
   const service="/grodno/remont-"+route+"/", html=await get(service), manualPath="/instrukcii/"+manual+"/", guidePath="/spravochnik/"+guide+"/";
   assert.match(html,/id="expert-guide"/);assert.match(html,/Что сообщить мастеру/);assert.match(html,/noindex/i);assert(html.includes('href="'+manualPath+'"'));
   assert.match(await get(manualPath),/noindex/i);assert.match(await get(guidePath),/noindex/i);
   for(const slug of slugs){const path="/poleznoe/"+slug+"/";assert(html.includes('href="'+path+'"'));const article=await get(path);assert.match(article,/noindex/i);assert.match(article,/Документация производителей/);assert(article.includes('href="'+service+'#expert-guide"'));assert(article.includes('href="'+manualPath+'"'));assert(article.includes('href="'+guidePath+'"'));}
 }
 const steam=await get("/grodno/remont-parogeneratorov/");assert.match(steam,/id="steam-recall"/);assert.match(steam,/https:\/\/www\.versunihome\.ru\/Recall\/Index/);
 const water=await get("/grodno/remont-vodonagrevateley/");assert.match(water,/не отключайте циркуляционный насос/);
 const waterGuide=await get("/spravochnik/vodonagrevateli/");assert.match(waterGuide,/не отключайте циркуляционный насос/);
 console.log("OK: 30 remaining appliance scenarios, 10 articles, 5 guides and manual libraries; recall and water safety.");
 const tradeGroups=[["santehnika",["santehnika-zalitie-i-avarijnaya-sluzhba","santehnika-napor-i-schetchik","santehnika-zasor-i-podklyuchenie-tehniki"]],["elektrika",["elektrik-avtomat-uzo-difavtomat","elektrik-mertsanie-i-osveshchenie","elektrik-podklyuchenie-moshchnoy-tehniki"]]];
 for(const [kind,slugs] of tradeGroups){const service="/grodno/uslugi-"+kind+"/",html=await get(service);assert.match(html,/noindex/i);for(const id of ["expert-guide","trade-emergency","trade-articles","jobs"])assert(html.includes('id="'+id+'"'));assert.match(html,/href="tel:112"/);assert.match(html,/href="tel:115"/);if(kind==="elektrika")assert.match(html,/href="tel:144"/);assert.match(html,/data-urgent="true"/);for(const slug of slugs){const path="/poleznoe/"+slug+"/";assert(html.includes('href="'+path+'"'));const article=await get(path);assert.match(article,/noindex/i);assert.match(article,/Документация производителей/);assert(article.includes('href="'+service+'#expert-guide"'));assert(article.includes('href="'+service+'#jobs"'));if(slug===slugs[0])assert.match(article,/href="tel:112"/);}}
 console.log("OK: 2 engineering services, 6 articles, emergency links and noindex.");
 const {matchesSearch}=await import("../src/lib/interactive-search.ts");
 assert(matchesSearch("бош SMV 46", "Bosch","SMV46"));
 assert(matchesSearch("S5 Max Roborock","Roborock","S5 Max"));
 assert(matchesSearch("розетка, греется","Греется розетка"));
 assert(!matchesSearch("Samsung","Bosch","SMV46"));assert(!matchesSearch("???","Bosch","SMV46"));
 console.log("OK: lookup normalization, aliases and order-independent queries.");
 // Stage 9 — journal themes, care articles, sources and reciprocal service routes.
 const {journalCareA}=await import("../src/lib/expert-content/journal-care-a.ts");
 const {journalCareB}=await import("../src/lib/expert-content/journal-care-b.ts");
 const journalArticles=[...journalCareA,...journalCareB];
 const journalRoutes={"coffee":"remont-kofemashin","washer":"remont-stiralnyh-mashin","dishwasher":"remont-posudomoechnyh-mashin","dryer":"remont-sushilnyh-mashin","robot":"remont-robotov-pylesosov","vacuum":"remont-pylesosov","oven":"remont-duhovyh-shkafov","hob":"remont-varochnyh-paneley","range":"remont-elektroplit","gasRange":"remont-gazovyh-plit","rangeHood":"remont-vytyazhek","refrigerator":"remont-holodilnikov","microwave":"remont-mikrovolnovok","steam":"remont-parogeneratorov","air":"remont-kondicionerov","water":"remont-vodonagrevateley","plumbing":"uslugi-santehnika","electrical":"uslugi-elektrika"};
 assert.equal(journalArticles.length,18);
 assert.equal(new Set(journalArticles.map(a=>a.category)).size,18);
 assert.equal(new Set(journalArticles.map(a=>a.slug)).size,18);
 const journal=await get("/poleznoe/");
 assert.match(journal,/noindex/i);assert.match(journal,/Темы журнала/);assert(journal.includes('href="/instrukcii/"'));
 assert((await get("/instrukcii/")).includes('href="/poleznoe/"'));
 for(const a of journalArticles){
   assert.equal(a.sections.length,4,a.slug);assert(a.sources.length&&a.sources.every(s=>s.url.startsWith("https://")&&s.appliesTo&&s.checkedOn),a.slug);
   const path="/poleznoe/"+a.slug+"/",servicePath="/grodno/"+journalRoutes[a.category]+"/";
   assert(journal.includes('href="'+path+'"'),"Journal link "+path);
   const article=await get(path);
   assert.match(article,/noindex/i);assert.match(article,/Документация производителей/);
   assert(article.includes('href="'+servicePath+'"')||article.includes('href="'+servicePath+'#'),"Article service link "+path);
   for(let i=0;i<4;i++)assert(article.includes('id="part-'+i+'"'),path);
   assert((await get(servicePath)).includes('href="'+path+'"'),"Service backlink "+path);
 }
 console.log("OK: 18 new articles, 72 sections, journal filters and reciprocal service and library links.");
 const library=await get("/instrukcii/");
 const libraryText=library.replace(/<!--[^]*?-->/g,"");
 assert.ok(libraryText.includes(`${catalogReport.overview.catalogEntries} каталожных записей · ${catalogReport.overview.categories} категорий`),"Rendered catalog totals");
 assert.ok(libraryText.includes(`Отдельных карточек моделей: ${catalogReport.counts.models}`),"Rendered individual-card count");
 for(const [route,pattern] of [["posudomoechnye-mashiny/dishwasher-zanussi-zdln5531",/запись русского руководства/],["posudomoechnye-mashiny/dishwasher-zanussi-zdln2621",/запись русского руководства/],["roboty-pylesosy/robot-dreame-d9maxgen2",/запись русского руководства/],["roboty-pylesosy/robot-xiaomi-mirobotvacuum",/точный документ пока не подтверждён/]]){
  const html=await get("/instrukcii/"+route+"/");assert.match(html,pattern);assert.match(html,/noindex/i);
 }
 for(const [category,slug] of [["kuhonnye-vytyazhki","remont-vytyazhek"],["holodilniki","remont-holodilnikov"],["mikrovolnovye-pechi","remont-mikrovolnovok"]]){
  const html=await get("/instrukcii/"+category+"/");assert(html.includes('href="/grodno/'+slug+'/#models"'));
 }
 console.log("OK: catalog totals, Russian lookup cards and complete catalog links.");
 assert.match(await get("/robots.txt"),/User-agent: \*/i);
 assert.doesNotMatch(await get("/sitemap.xml"),/<loc>/i);
 console.log("OK: service, 8 expert scenarios, 5 articles, 21 guides, 112 diagnostic records, 21 brand services, robots, sitemap.");
}finally{child.kill()}
