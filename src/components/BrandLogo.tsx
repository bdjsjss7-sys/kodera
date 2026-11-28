"use client";
import { useState } from "react";
export function BrandLogo({name,slug}:{name:string;slug:string}){
 const [failed,setFailed]=useState(false);
 if(failed)return <span className="brand-logo-text is-fallback">{name}</span>;
 return <img className="brand-logo-image" src={`/brands/${slug}.${slug==="polaris"?"jpg":"svg"}`} alt={name} loading="lazy" onError={()=>setFailed(true)}/>;
}
