"use client";
import {useState} from "react";
export function WasherHeroImage(){
 const [failed,setFailed]=useState(false);
 return <img className="washer-main-photo" src={failed?"/washer-hero.svg":"/washer-hero.jpg"} alt="" fetchPriority="high" onError={()=>setFailed(true)}/>;
}
