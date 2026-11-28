import fs from "node:fs/promises";
import path from "node:path";
const outputDir=path.resolve("public");
const photo=path.join(outputDir,"coffee-hero.jpg");
const files=[
 {path:photo,urls:[
  "https://images.pexels.com/photos/12090814/pexels-photo-12090814.jpeg?auto=compress&cs=tinysrgb&w=2200",
  "https://images.pexels.com/photos/13096241/pexels-photo-13096241.jpeg?auto=compress&cs=tinysrgb&w=2200"
 ],type:"image/jpeg"},
 {path:path.join(outputDir,"brands","philips.svg"),urls:["https://commons.wikimedia.org/wiki/Special:Redirect/file/Philips_logo_new.svg"],type:"image/svg+xml"},
 {path:path.join(outputDir,"brands","saeco.svg"),urls:["https://commons.wikimedia.org/wiki/Special:Redirect/file/Saeco.svg"],type:"image/svg+xml"},
 {path:path.join(outputDir,"brands","jura.svg"),urls:["https://commons.wikimedia.org/wiki/Special:Redirect/file/Jura_Logo.svg"],type:"image/svg+xml"}
];
async function download({path:dest,urls,type}){
 try{const s=await fs.stat(dest);if(s.size>800)return;}catch{}
 await fs.mkdir(path.dirname(dest),{recursive:true});
 for(const url of urls){
  try{
   const res=await fetch(url,{headers:{"User-Agent":"Codera-site/1.0 (asset-download)","Accept":"image/*"},signal:AbortSignal.timeout(6500)});
   if(!res.ok)continue;
   const contentType=res.headers.get("content-type")||"";
   if(!contentType.includes("image/")&&!contentType.includes("svg"))continue;
   const bytes=Buffer.from(await res.arrayBuffer());
   if(bytes.length<800||bytes.length>5000000)continue;
   const tmp=dest+".tmp";await fs.writeFile(tmp,bytes);await fs.rename(tmp,dest);
   console.log("[assets] loaded",path.basename(dest),Math.round(bytes.length/1024)+"KB");
   return;
  }catch(e){console.warn("[assets] download failed:",path.basename(dest),String(e).slice(0,90))}
 }
 console.warn("[assets] unavailable:",path.basename(dest),"using fallback where available");
}
await Promise.all(files.map(download));
