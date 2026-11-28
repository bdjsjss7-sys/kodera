import {notFound} from "next/navigation";
import Link from "next/link";
import {DishwasherSeoPage,dishwasherMetadata} from "@/components/DishwasherSeoPage";
import {dishwasherSymptoms,dishwasherSymptomPath,dishwasherPath,dishwasherGuidePath} from "@/lib/dishwasher-routes";
import {dishwasherPrices} from "@/lib/dishwasher";
type Props={params:Promise<{symptom:string}>};
export const dynamicParams=false;
export function generateStaticParams(){return dishwasherSymptoms.map(s=>({symptom:s.slug}))}
export async function generateMetadata({params}:Props){const {symptom}=await params;const s=dishwasherSymptoms.find(x=>x.slug===symptom);return s?dishwasherMetadata("Посудомоечная машина "+s.title.toLowerCase()+" — ремонт в Гродно",s.description+". Причины, безопасные действия и диагностика.",dishwasherSymptomPath(symptom)):{}}
export default async function Page({params}:Props){const {symptom}=await params;const s=dishwasherSymptoms.find(x=>x.slug===symptom);if(!s)notFound();return <DishwasherSeoPage title={"Посудомоечная машина "+s.title.toLowerCase()} description={s.description+". Диагностика и ремонт в Гродно."} path={dishwasherSymptomPath(symptom)} crumbs={[{label:"Ремонт посудомоечных машин",href:dishwasherPath}]} commercial><h2>Возможные причины</h2><p>{s.cause}</p><h2>Безопасная самостоятельная проверка</h2><p>{s.action}</p><h2>Что проверяет мастер</h2><p>{s.diagnosis}</p><h2>Ориентировочные цены</h2><div className="washer-prices">{dishwasherPrices.filter(p=>s.works.includes(p.name)).map(p=><div key={p.name}><span>{p.name}</span><strong>от {p.price} BYN</strong></div>)}</div><p>Не сумма всех работ; точный перечень определяется диагностикой. Запчасти оплачиваются отдельно.</p><Link href={dishwasherGuidePath}>Найти код ошибки</Link><h2>Другие неисправности</h2><div className="dw-seo-grid">{dishwasherSymptoms.filter(x=>x.slug!==symptom).map(x=><Link key={x.slug} href={dishwasherSymptomPath(x.slug)}>{x.title}</Link>)}</div></DishwasherSeoPage>}
