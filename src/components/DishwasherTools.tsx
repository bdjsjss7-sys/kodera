"use client";
import {CopyServiceSummary} from "./CopyServiceSummary";

import {dishwasherErrorPath,dishwasherSlug} from "@/lib/dishwasher-routes";
import {ApplianceErrorSearch} from "@/components/ApplianceErrorSearch";
import {useState} from "react";
import {dishwasherPrices} from "@/lib/dishwasher";
import {phone} from "@/lib/catalog";
import {Calculator, Phone} from "lucide-react";
export type ErrorGroup={brand:string;source:string;entries:{code:string;title:string;cause:string;action:string;diagnosis:string;model:string;source:string}[]};
export function DishwasherErrorSearch({groups}:{groups:ErrorGroup[]}){return <ApplianceErrorSearch groups={groups.map(b=>({brand:b.brand,entries:b.entries.map(e=>({...e,href:dishwasherErrorPath(dishwasherSlug(b.brand),dishwasherSlug(e.code))}))}))} example="E15, F11, i30"/>}
export function DishwasherCalculator({brands}:{brands:string[]}){
const [brand,setBrand]=useState("");const [type,setType]=useState("");const [work,setWork]=useState("");const item=dishwasherPrices.find(p=>p.name===work);
return <div className="dw-calculator"><div><span className="washer-kicker">ОРИЕНТИРОВОЧНАЯ СТОИМОСТЬ</span><h3><Calculator size={22}/> Рассчитать стоимость работ</h3><p>Выберите предполагаемый вид работ. Симптом не определяет точную неисправность, поэтому цена подтверждается после диагностики.</p><div className="dw-calc-fields"><label>Производитель<select value={brand} onChange={e=>setBrand(e.target.value)}><option value="">Не выбран</option>{brands.map(b=><option key={b}>{b}</option>)}</select></label><label>Тип машины<select value={type} onChange={e=>setType(e.target.value)}><option value="">Не выбран</option>{["Встраиваемая","Отдельностоящая","Компактная"].map(t=><option key={t}>{t}</option>)}</select></label><label>Вид работ<select value={work} onChange={e=>setWork(e.target.value)}><option value="">Выберите работу</option>{dishwasherPrices.map(p=><option key={p.name}>{p.name}</option>)}</select></label></div></div><aside className="dw-calc-result" aria-live="polite"><small>Стоимость выбранной работы</small><strong>{item?"от "+item.price+" BYN":"Уточняется"}</strong><p>{[brand,type,work].filter(Boolean).join(" · ")||"Выберите вид работ"}</p><p>Без деталей. Выезд, диагностика, демонтаж и итоговая смета согласуются отдельно. Марка и тип не изменяют цену автоматически.</p><a className="washer-btn" href={"tel:"+phone}><Phone size={17}/> Уточнить стоимость</a><CopyServiceSummary category="Посудомоечная машина" fields={[brand,type,work]} className="washer-btn"/></aside></div>}
