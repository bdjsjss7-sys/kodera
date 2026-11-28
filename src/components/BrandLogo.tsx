"use client";
import {useState} from "react";
export function BrandLogo({name,slug}:{name:string;slug:string}){
 const [failed,setFailed]=useState(false);
 return failed
 ? <span className="brand-logo-fallback" aria-label={name}>{name}</span>
 : <img className="brand-logo-image" src={slug==="kaffit"?"https://kaffit-russia.ru/wp-content/uploads/2022/04/logo-1.png":`/brands/${slug}.svg`} alt={name} loading="lazy" onError={()=>setFailed(true)}/>;
}
