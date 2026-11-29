"use client";
import {useState} from "react";
const trademark=(id:string)=>"https://tsdr.uspto.gov/img/"+id+"/large";
const commons=(file:string)=>"https://commons.wikimedia.org/wiki/Special:FilePath/"+encodeURIComponent(file)+"?width=480";
const sources:Record<string,string[]>={
Roborock:[commons("Roborock logo.svg")],
Dreame:[commons("Logo of Dreame.svg")],
Xiaomi:[commons("Xiaomi logo horizontal (2021-).svg")],
Ecovacs:[commons("ECOVACS ROBOTICS.png")],
iRobot:[commons("IRobot Green logo.svg")],
Polaris:["https://polaris.ru/_nuxt/img/logo.0814ada.svg"],
Samsung:[commons("Samsung wordmark.svg"),commons("Samsung logo wordmark.svg")],
Lydsto:[trademark("97656274"),trademark("90297916")],
Viomi:["https://companieslogo.com/img/orig/VIOT_BIG-d021b89a.svg"],
Midea:[commons("Midea.svg")],
Roidmi:[commons("Roidmi Logo RGB.svg")],
Eufy:[commons("Eufy Logo.jpg")],
Yeedi:[trademark("98417173"),trademark("97304123")],
"360":[trademark("97911803")],
ILIFE:[trademark("90277134"),trademark("90277136")],
Hobot:["https://cloud.tipo.gov.tw/S282/S282WV1/pic/20160227/100/007/219/pic_100007219_20110223_1.jpg"],
Kitfort:["https://kitfort.ru/local/templates/kitfort_new25(1)/img/logo-m.png"],
Tefal:[commons("Tefal logo.svg")]
};
export function RobotBrandLogo({name}:{name:string}){const [index,I]=useState(0);const url=sources[name]?.[index];return url?<img key={url} src={url} alt={name} data-brand={name} width={160} height={48} loading="lazy" decoding="async" onError={()=>I(i=>i+1)}/>:<strong className="robot-brand-fallback">{name}</strong>}
