"use client";
import {useState} from "react";
const local=new Set(["bosch","siemens","electrolux","miele","smeg"]);
const commons:Record<string,string>={"aeg":"AEG Logo Red CMYK.svg","gorenje":"Gorenje logo 2024.svg","beko":"New Beko logo.svg","whirlpool":"Whirlpool Corporation Logo (as of 2017).svg","indesit":"Indesit Company logo.svg","hotpoint":"Logo Hotpoint-Ariston.png","samsung":"Samsung wordmark.svg","neff":"NEFF Logo EN.svg"};
export function OvenBrandLogo({slug,name}:{slug:string;name:string}){const [failed,setFailed]=useState(false);const src=local.has(slug)?"/brands/oven-"+slug+".svg":commons[slug]?"https://commons.wikimedia.org/wiki/Special:FilePath/"+encodeURIComponent(commons[slug])+"?width=320":undefined;return <span className="oven-brand-mark" data-brand={slug}>{src&&!failed?<img src={src} alt={name} width={130} height={32} decoding="async" onError={()=>setFailed(true)}/>:<span className="oven-brand-fallback">{name}</span>}</span>}
