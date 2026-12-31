"use client";
import {useState} from "react";
export function CopyServiceSummary({category,fields,className="btn outline"}:{category:string;fields:(string|undefined|false|null)[];className?:string}){
  const values=fields.filter(Boolean);
  const description=[category,...values].join(" · ");
  const [last,setLast]=useState<{description:string;ok:boolean}|null>(null);
  const current=last?.description===description?last:null;
  if(!values.length)return null;
  return <div style={{marginTop:12}}>
    <button className={className} type="button" onClick={async()=>{
      try{await navigator.clipboard.writeText(description);setLast({description,ok:true});}
      catch{setLast({description,ok:false});}
    }}>Скопировать данные для мастера</button>
    <p aria-live="polite">{current?.ok?"Данные скопированы. Это не отправка заявки.":current?"Скопируйте описание вручную.":""}</p>
    {current&&!current.ok&&<label>Описание для мастера<textarea readOnly rows={3} value={description} style={{width:"100%"}}/></label>}
  </div>;
}
