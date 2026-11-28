"use client";
import { useState } from "react";
export function BrandLogo({name,slug}:{name:string;slug:string}){
 const [failed,setFailed]=useState(false);
 const showIcon=!failed&&slug!=="polaris";
 return <div className={`brand-lockup brand-lockup-${slug}`}>
   {showIcon&&<img className="brand-logo-image" src={`/brands/${slug}.svg`} alt="" loading="lazy" onError={()=>setFailed(true)}/>}
   <span className="brand-logo-text">{name}</span>
 </div>;
}
