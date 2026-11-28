"use client";
import {useState} from "react";
export function BrandLogo({name,slug}:{name:string;slug:string}){
 const [failed,setFailed]=useState(false);
 return failed
 ? <span className="brand-logo-fallback" aria-label={name}>{name}</span>
 : <img className="brand-logo-image" src={`/brands/${slug}.svg`} alt={name} loading="lazy" onError={()=>setFailed(true)}/>;
}
