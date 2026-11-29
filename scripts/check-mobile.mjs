import { spawn } from "node:child_process";
import assert from "node:assert/strict";
import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";
const child=spawn(process.execPath,["node_modules/next/dist/bin/next","start","-H","127.0.0.1","-p","3101"],{stdio:"inherit"});
const url="http://127.0.0.1:3101";
let browser;
try {
 let ready=false;
 for(let i=0;i<60;i++){try{if((await fetch(url)).ok){ready=true;break}}catch{}await new Promise(r=>setTimeout(r,1000))}
 assert(ready,"Production server did not start");
 await mkdir("qa-artifacts",{recursive:true});
 browser=await chromium.launch({headless:true});
 for(const width of [320,360,390,412,768,1024,1440]){
  const page=await browser.newPage({viewport:{width,height:850},deviceScaleFactor:1});
  const errors=[];page.on("pageerror",e=>errors.push(e.message));
  await page.goto(url+"/grodno/remont-kofemashin/",{waitUntil:"domcontentloaded"});
  await page.screenshot({path:"qa-artifacts/service-"+width+".png",fullPage:false});
  const size=await page.evaluate(()=>({scroll:document.documentElement.scrollWidth,viewport:document.documentElement.clientWidth,offenders:[...document.querySelectorAll('body *')].filter(e=>e.getBoundingClientRect().right>innerWidth+2&&e.getBoundingClientRect().width>0).slice(0,15).map(e=>({tag:e.tagName,className:String(e.className),right:e.getBoundingClientRect().right}))}));
  assert(size.scroll<=size.viewport+2,"Horizontal overflow at "+width+": "+JSON.stringify(size));
  assert.equal(await page.locator("h1").count(),1);
  assert.equal(await page.locator(".brand-logo-card").count(),21);
  if(width<=760){
   assert(await page.locator(".codera-mobile-contact").isVisible());
   assert.equal(await page.locator(".codera-mobile-contact a").count(),2);
   await page.locator(".codera-mobile-menu summary").click();
   assert(await page.locator(".codera-mobile-menu").evaluate(e=>e.open));
   await page.locator(".codera-mobile-menu summary").click();
  }
  const first=page.locator(".compact-fault").first();
  await first.locator("summary").click();
  assert(await first.evaluate(e=>e.open));
  assert.equal(errors.length,0,errors.join("; "));
  await page.close();
 }
}finally{await browser?.close();child.kill()}
