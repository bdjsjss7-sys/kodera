"use client";
import {useState} from "react";
const sources=["/washer-hero.webp","https://images.pexels.com/photos/4700391/pexels-photo-4700391.jpeg?auto=compress&cs=tinysrgb&w=1400","https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f4/Front_loader_Washing_machine.jpg/500px-Front_loader_Washing_machine.jpg","/washer-hero.svg"];
export function WasherHeroImage(){const [i,setI]=useState(0);return <img src={sources[i]} alt="" fetchPriority="high" onError={()=>setI(n=>Math.min(n+1,sources.length-1))}/>;}
