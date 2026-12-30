import {GasEmergencyNote} from "@/components/GasEmergencyNote";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AlertTriangle } from "lucide-react";
import { gasFaults, gasFaultPath, gasRangePath } from "@/lib/gas-range";
import { phone } from "@/lib/catalog";
import { absoluteUrl, serializeJsonLd } from "@/lib/seo";
type Props = { params: Promise<{ fault: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return gasFaults.map(([fault]) => ({ fault })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { fault } = await params;
  const item = gasFaults.find(([id]) => id === fault);
  return item ? { title: `${item[1]} — газовая плита в Гродно | Codera`, description: `${item[2]} ${item[3]}`, alternates: { canonical: gasFaultPath(fault) }, robots: { index: false, follow: true }, openGraph: { type: "website", locale: "ru_BY", siteName: "Codera", url: absoluteUrl(gasFaultPath(fault)), title: item[1], description: item[2] } } : {};
}
export default async function Page({ params }: Props) {
  const { fault } = await params;
  const item = gasFaults.find(([id]) => id === fault);
  if (!item) notFound();
  const [id, title, description, advice] = item;
  const danger = id === "smell" || id === "flame" || id === "uneven" || id === "oven";
  const schema = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Главная", item: absoluteUrl("/") }, { "@type": "ListItem", position: 2, name: "Ремонт газовых плит в Гродно", item: absoluteUrl(gasRangePath) }, { "@type": "ListItem", position: 3, name: title, item: absoluteUrl(gasFaultPath(id)) }] };
  return <main className="oven-page hob-page gas-fault-page"><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(schema) }}/><section className="hob-hero"><div className="oven-wrap"><nav className="crumbs"><Link href="/">Главная</Link> / <Link href={gasRangePath}>Ремонт газовых плит в Гродно</Link></nav><h1>{title}</h1><p>{description}</p></div></section><div className="oven-wrap">{id==="smell"&&<GasEmergencyNote id="safety"/>}<section className={danger ? "gas-fault-advice gas-fault-advice-danger" : "gas-fault-advice"}>{danger && <AlertTriangle size={25}/>}<div><h2>{id === "smell" ? "Действия при запахе газа" : "Безопасные дальнейшие действия"}</h2><p>{id === "smell" ? "Немедленно покиньте опасную зону. Не включайте и не выключайте электроприборы, не зажигайте огонь. Из безопасного места звоните 104 или 112." : advice}</p><p>Работы с газовой арматурой, горелками, газ-контролем и соединениями относятся к уполномоченной газовой организации. Codera не заявляет разрешение на их выполнение. Если есть подозрение на опасность, не пользуйтесь плитой.</p>{id === "smell" ? <p><a className="btn primary" href="tel:104">Аварийная служба 104</a> <a className="btn outline" href="tel:112">112</a></p> : <p>При обращении в Codera можно уточнить только возможность оценки электрической части прибора. Сообщите полную модель, тип плиты и характер симптома. Цена, выезд и возможность обслуживания заранее не подтверждены.</p>}</div></section>{id!=="smell"&&<section className="oven-section"><h2>Вернуться к выбору симптома</h2><Link className="btn primary" href={gasRangePath+"#diagnostics"}>Все симптомы →</Link> <Link href={gasRangePath+"#contact"}>Описать неисправность Codera →</Link><p>Для вопросов по газовой части обратитесь в уполномоченную организацию. Смежные разделы Codera: <Link href="/grodno/remont-elektroplit/">электроплиты</Link> и <Link href="/grodno/remont-duhovyh-shkafov/">духовые шкафы</Link>.</p><a href={`tel:${phone}`}>Связаться с Codera по электрической части</a><p><Link href={gasRangePath+"#expert-guide"}>Безопасное уточнение признаков</Link></p></section>}</div></main>;
}
