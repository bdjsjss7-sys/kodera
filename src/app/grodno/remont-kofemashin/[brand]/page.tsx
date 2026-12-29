import type {Metadata} from "next";
import Link from "next/link";
import {notFound} from "next/navigation";
import {GuideShell} from "@/components/CoffeeGuide";
import {CoffeeBrandAdvice} from "@/components/CoffeeBrandAdvice";
import {errorBrands,findBrand,guidePath,brandServicePath,publishedBrandPages} from "@/lib/coffee-routes";
import {indexingEnabled,coffeeServicePath} from "@/lib/seo";
type Props={params:Promise<{brand:string}>};
export function generateStaticParams(){return errorBrands.map(b=>({brand:b.slug}))}
export const dynamicParams=false;
export async function generateMetadata({params}:Props):Promise<Metadata>{const b=findBrand((await params).brand);if(!b)return {};const path=brandServicePath(b.slug);return {title:`Ремонт кофемашин ${b.brand} в Гродно`,description:`Диагностика кофемашин ${b.brand} в Гродно. Стоимость работ, условия выезда и гарантия до 24 месяцев.`,alternates:{canonical:path},robots:{index:indexingEnabled&&publishedBrandPages.includes(path),follow:true}}}
export default async function Page({params}:Props){const b=findBrand((await params).brand);if(!b)notFound();return <GuideShell><nav><Link href="/">Главная</Link> / <Link href={coffeeServicePath}>Ремонт кофемашин в Гродно</Link> / {b.brand}</nav><h1>Ремонт кофемашин {b.brand} в Гродно</h1><p>Уточним модель, симптомы и возможность выезда. Стоимость работ согласуется после диагностики; гарантия на работы до 24 месяцев с фиксацией конкретного срока при заказе.</p><CoffeeBrandAdvice slug={b.slug} brand={b.brand}/><h2>Неисправности и сообщения {b.brand}</h2><div className="guide-grid">{b.entries.map(e=><Link key={e.slug} href={guidePath(b.slug,e.slug)}><strong>{e.title}</strong><span>{e.model}</span></Link>)}</div><p><Link href={coffeeServicePath+"#prices"}>Прайс-лист и условия ремонта</Link></p></GuideShell>}
