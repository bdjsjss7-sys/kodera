import {readFile,mkdir,copyFile,writeFile} from "node:fs/promises";
import {join} from "node:path";
const dir="qa-artifacts/browser";
const out="qa-artifacts/final-review";
await mkdir(out,{recursive:true});
const report=JSON.parse(await readFile(join(dir,"report.json"),"utf8"));
const issueGroups={};
for(const c of report.cases)for(const issue of c.issues){const key=issue.status+":"+issue.code;const group=issueGroups[key]??={count:0,samples:[]};group.count++;if(group.samples.length<8)group.samples.push({route:c.route,width:c.width,target:issue.target,detail:issue.detail});}
const top=new Set(["/","/instrukcii/","/poleznoe/","/privacy/",...report.routes.filter(p=>/^\/grodno\/[^/]+\/$/.test(p))]);
const sampleRoutes=[...top,...(report.dynamicCoverage||[]).filter(x=>x.template.includes("/instrukcii/")||x.template.includes("/poleznoe/")||x.template.includes("/spravochnik/kofemashiny/")).map(x=>x.sample)];
const screenshots=[];
for(const route of new Set(sampleRoutes))for(const width of [390,1440]){
 const name=route==="/"?"home":route.slice(1,-1).replaceAll("/","__");
 const source=join(dir,name,String(width),"page.jpg"),filename=name+"-"+width+".jpg";
 try{await copyFile(source,join(out,filename));screenshots.push({route,width,filename});}catch{}
}
try{await copyFile(join(dir,"grodno__remont-gazovyh-plit","1440","gas-gallery.png"),join(out,"gas-gallery.png"));}catch{}
const summary={mode:report.mode,routeCount:report.routes.length,caseCount:report.cases.length,widths:report.widths,staticTemplates:report.staticTemplates,dynamicCoverage:report.dynamicCoverage,summary:report.summary,issueGroups,screenshots,performance:report.cases.filter(c=>top.has(c.route)&&[390,1440].includes(c.width)).map(c=>({route:c.route,width:c.width,performance:c.performance}))};
await writeFile(join(out,"browser-summary.json"),JSON.stringify(summary,null,2));
console.log(JSON.stringify({routeCount:summary.routeCount,caseCount:summary.caseCount,staticTemplates:summary.staticTemplates?.length,dynamicTemplates:summary.dynamicCoverage?.length,summary:summary.summary,issueTypes:Object.fromEntries(Object.entries(issueGroups).map(([k,v])=>[k,v.count]))}));
