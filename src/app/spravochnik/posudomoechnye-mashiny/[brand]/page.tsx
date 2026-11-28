import {notFound} from "next/navigation";
import Link from "next/link";
import {DishwasherSeoPage,dishwasherMetadata} from "@/components/DishwasherSeoPage";
import {dishwasherGroups,dishwasherGuidePath,dishwasherErrorPath,dishwasherBrandPath} from "@/lib/dishwasher-routes";
type Props={params:Promise<{brand:string}>};
export const dynamicParams=false;
export function generateStaticParams(){return dishwasherGroups.map(b=>({brand:b.slug}))}
export async function generateMetadata({params}:Props){const {brand}=await params;const b=dishwasherGroups.find(x=>x.slug===brand);return b?dishwasherMetadata("Коды ошибок посудомоечных машин "+b.brand,"Расшифровка обозначений "+b.brand+" с ограничениями по сериям и ссылками на документацию.",dishwasherErrorPath(brand)):{}}
export default async function Page({params}:Props){const {brand}=await params;const b=dishwasherGroups.find(x=>x.slug===brand);if(!b)notFound();return <DishwasherSeoPage title={"Коды ошибок посудомоечных машин "+b.brand} description="Сверьте точный номер модели и полное обозначение ошибки. Для разных платформ одной марки значения могут отличаться." path={dishwasherErrorPath(brand)} crumbs={[{label:"Справочник",href:dishwasherGuidePath}]}><p><a href={b.source} target="_blank" rel="noopener noreferrer">Документация производителя</a></p><div className="dw-seo-grid">{b.entries.map(e=><Link key={e.slug} href={dishwasherErrorPath(brand,e.slug)}><strong>{e.code} — {e.title}</strong><p>{e.model}</p></Link>)}</div><Link href={dishwasherBrandPath(brand)}>Ремонт {b.brand} в Гродно</Link></DishwasherSeoPage>}
