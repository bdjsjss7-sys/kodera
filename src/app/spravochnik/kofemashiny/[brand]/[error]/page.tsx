import type {Metadata} from "next";
import Link from "next/link";
import {notFound} from "next/navigation";
import {GuideShell} from "@/components/CoffeeGuide";
import {errorBrands,findBrand,guidePath,brandServicePath,publishedErrorPages} from "@/lib/coffee-routes";
import {indexingEnabled} from "@/lib/seo";
type Props={params:Promise<{brand:string;error:string}>};
export function generateStaticParams(){return errorBrands.flatMap(b=>b.entries.map(e=>({brand:b.slug,error:e.slug})))}
export const dynamicParams=false;
export async function generateMetadata({params}:Props):Promise<Metadata>{const p=await params,b=findBrand(p.brand),e=b?.entries.find(e=>e.slug===p.error);if(!b||!e)return {};const path=guidePath(b.slug,e.slug);return {title:`${e.title} — ${b.brand}`,description:`${b.brand}, ${e.model}. ${e.title}: ${e.meaning}`,alternates:{canonical:path},robots:{index:indexingEnabled&&publishedErrorPages.includes(path),follow:true}}}
export default async function Page({params}:Props){const p=await params,b=findBrand(p.brand),e=b?.entries.find(e=>e.slug===p.error);if(!b||!e)notFound();return <GuideShell><nav><Link href="/spravochnik/kofemashiny/">Справочник</Link> / <Link href={guidePath(b.slug)}>{b.brand}</Link></nav><h1>{b.brand}: {e.title}</h1><p>Серия или модель: {e.model}</p>{e.displayMessage&&<p>Оригинальное обозначение: {e.displayMessage}</p>}<h2>Что означает</h2><p>{e.meaning}</p><h2>Диагностика и решение</h2><p>{e.action}</p><p>Не вскрывайте корпус и не обходите защитные блокировки. Внутренние проверки выполняет специалист. Расшифровку необходимо сверить с документацией именно вашей модели.</p><p><a href={e.source} rel="noopener noreferrer" target="_blank">Справочный источник (требует проверки)</a></p><p><Link href={brandServicePath(b.slug)}>Ремонт {b.brand} в Гродно</Link></p><h2>Другие сообщения {b.brand}</h2><div className="guide-grid">{b.entries.filter(x=>x.slug!==e.slug).slice(0,6).map(x=><Link key={x.slug} href={guidePath(b.slug,x.slug)}>{x.title}</Link>)}</div></GuideShell>}
