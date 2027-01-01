"use client";
import {useState} from "react";
import Link from "next/link";
import {Search} from "lucide-react";
import {matchesSearch} from "@/lib/interactive-search";
import {articles,articleCategories} from "@/lib/articles";
import {ArticleCard} from "./ArticleCards";

const topics=[
  {id:"care",title:"Уход и обслуживание",kinds:["Обслуживание"]},
  {id:"use",title:"Эксплуатация",kinds:["Эксплуатация"]},
  {id:"diagnosis",title:"Симптомы и диагностика",kinds:["Диагностика"]},
  {id:"safety",title:"Безопасность",kinds:["Безопасность"]},
  {id:"choice",title:"Выбор и ремонт",kinds:["Выбор техники","Выбор решения","Выбор ремонта"]},
] as const;
const topicFor=(kind:string)=>topics.find(t=>(t.kinds as readonly string[]).includes(kind))?.id??"other";
export function ArticleDirectory({ photos }: { photos: Record<string, string | undefined> }){
  const [category,setCategory]=useState("all");
  const [topic,setTopic]=useState("all");
  const [query,setQuery]=useState("");
  const pool=articles.filter(a=>category==="all"||category===a.category);
  const list=pool.filter(a=>(topic==="all"||topicFor(a.kind)===topic)&&matchesSearch(query,a.title,a.description,a.kind,...a.sections.flatMap(s=>[s.heading,s.text])));
  const selected=articleCategories.find(c=>c[0]===category);
  const otherCount=pool.filter(a=>topicFor(a.kind)==="other").length;
  return <>
    <div className="cd-article-controls">
      <label><Search size={20}/><input type="search" placeholder="Поиск по материалам" value={query} onChange={e=>setQuery(e.target.value)}/><span className="cd-sr-only">Поиск по материалам</span></label>
      <h3 className="cd-journal-filter-title">Темы журнала</h3>
      <div className="cd-article-filters" role="group" aria-label="Темы журнала">
        <button type="button" aria-pressed={topic==="all"} onClick={()=>setTopic("all")}>Все темы · {pool.length}</button>
        {topics.map(t=><button type="button" key={t.id} aria-pressed={topic===t.id} onClick={()=>setTopic(t.id)}>{t.title} · {pool.filter(a=>topicFor(a.kind)===t.id).length}</button>)}
        {otherCount>0&&<button type="button" aria-pressed={topic==="other"} onClick={()=>setTopic("other")}>Другие материалы · {otherCount}</button>}
      </div>
      <h3 className="cd-journal-filter-title">Техника и инженерные услуги</h3>
      <div className="cd-article-filters" role="group" aria-label="Категории">
        <button type="button" aria-pressed={category==="all"} onClick={()=>setCategory("all")}>Все</button>
        {articleCategories.map(c=><button type="button" key={c[0]} aria-pressed={category===c[0]} onClick={()=>setCategory(c[0])}>{c[1]}</button>)}
      </div>
    </div>
    {selected&&<p className="cd-journal-context"><Link href={"/grodno/"+selected[2]+"/"}>К странице услуги: {selected[1]} →</Link></p>}
    <p role="status">Найдено материалов: {list.length}</p>
    {(query||category!=="all"||topic!=="all")&&<button type="button" className="cd-journal-reset" onClick={()=>{setQuery("");setCategory("all");setTopic("all")}}>Сбросить фильтры</button>}
    <div className="cd-article-grid">{list.map(a=><ArticleCard key={a.slug} article={a} image={photos[a.slug]}/>)}</div>
    {!list.length&&<p>Попробуйте другой запрос, тему или категорию.</p>}
  </>;
}
