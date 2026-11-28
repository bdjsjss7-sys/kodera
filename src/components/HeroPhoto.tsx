"use client";
import { useState } from "react";
export function HeroPhoto(){
 const [error,setError]=useState(false);
 return <>
 {!error&&<img className="premium-machine-image" src="/coffee-hero.jpg" alt="Кофемашина с цифровым управлением" fetchPriority="high" onError={()=>setError(true)}/>}
 <span className="premium-image-filter" aria-hidden="true"/>
 </>;
}
