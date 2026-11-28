import { access, writeFile } from "node:fs/promises";
import { spawnSync } from "node:child_process";
const dest="public/washer-hero.jpg";
try{await access(dest);process.exit(0)}catch{}
const url="https://images.pexels.com/photos/4700391/pexels-photo-4700391.jpeg?auto=compress&cs=tinysrgb&w=1600";
try{
 const res=await fetch(url,{signal:AbortSignal.timeout(12000)});
 if(!res.ok)throw Error("HTTP "+res.status);
 const b=Buffer.from(await res.arrayBuffer());
 if(b.length<10000||b[0]!==255||b[1]!==216)throw Error("Invalid JPEG");
 await writeFile(dest,b);console.log("Washer hero saved locally."); 
}catch(e){
 console.warn("Fetch unavailable; trying curl:",e.message);
 const r=spawnSync("curl",["-fL","--max-time","15",url,"-o",dest],{stdio:"inherit"});
 if(r.status!==0)console.warn("Photo unavailable; local illustration will be shown.");
}
