import { access, copyFile, readdir } from "node:fs/promises";
import { homedir } from "node:os";
import { join } from "node:path";
const name="codera-washer-hero.webp";
const dest=join("public",name);
try { await access(dest); process.exit(0); } catch {}
const dirs=[join(homedir(),"Downloads"),join(homedir(),"Desktop"),process.cwd()];
if(process.env.OneDrive) dirs.push(join(process.env.OneDrive,"Desktop"),join(process.env.OneDrive,"Downloads"));
for(const dir of dirs){try{const files=await readdir(dir);const match=files.find(f=>/^codera-washer-hero(?: \(\d+\))?\.webp$/i.test(f));if(match){await copyFile(join(dir,match),dest);console.log("Codera hero installed:",dest);process.exit(0)}}catch{}}
console.warn("Missing codera-washer-hero.webp. Save the supplied image in Downloads or public.");
