import type {Metadata} from "next";
import Link from "next/link";
import {notFound} from "next/navigation";
import {GuideShell} from "@/components/CoffeeGuide";
import {CoffeeBrandAdvice} from "@/components/CoffeeBrandAdvice";
import {errorBrands,findBrand,guidePath,brandServicePath,publishedGuidePages} from "@/lib/coffee-routes";
import {indexingEnabled} from "@/lib/seo";
type Props={params:Promise<{brand:string}>};
export function generateStaticParams(){return errorBrands.map(b=>({brand:b.slug}))}
export const dynamicParams=false;
export async function generateMetadata({params}:Props):Promise<Metadata>{const b=findBrand((await params).brand);if(!b)return {};const path=guidePath(b.slug);return {title:`Ошибки кофемашин ${b.brand}: сообщения и диагностика`,description:`Справочник ошибок ${b.brand} по моделям: значения сообщений и направления диагностики.`,alternates:{canonical:path},robots:{index:indexingEnabled&&publishedGuidePages.includes(path),follow:true}}}
export default async function Page({params}:Props){const b=findBrand((await params).brand);if(!b)notFound();return <GuideShell><nav><Link href="/">Главная</Link> / <Link href="/spravochnik/kofemashiny/">Справочник</Link> / {b.brand}</nav><h1>Ошибки кофемашин {b.brand}</h1><p>Уточняйте серию и модель. Перечень не исчерпывающий, расшифровки требуют сверки с документацией конкретной модели.</p><CoffeeBrandAdvice slug={b.slug} brand={b.brand}/><div className="guide-grid">{b.entries.map(e=><Link key={e.slug} href={guidePath(b.slug,e.slug)}><strong>{e.title}</strong><span>{e.model}</span></Link>)}</div><p><Link href={brandServicePath(b.slug)}>Ремонт {b.brand} в Гродно</Link></p></GuideShell>}
