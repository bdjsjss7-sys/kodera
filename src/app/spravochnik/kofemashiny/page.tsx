import {ApplianceErrorSearch} from "@/components/ApplianceErrorSearch";
import {coffeeSearchGroups} from "@/lib/appliance-error-search";
import type {Metadata} from "next";
import Link from "next/link";
import {GuideShell} from "@/components/CoffeeGuide";
import {indexingEnabled} from "@/lib/seo";
import {errorBrands,guidePath,guideIndexApproved} from "@/lib/coffee-routes";
export const metadata:Metadata={title:"Справочник неисправностей и ошибок кофемашин",description:"Сообщения дисплея, коды ошибок и диагностика кофемашин по маркам и сериям.",alternates:{canonical:"/spravochnik/kofemashiny/"},robots:{index:indexingEnabled&&guideIndexApproved,follow:true}};
export default function Page(){return <GuideShell><nav aria-label="Хлебные крошки"><Link href="/">Главная</Link> / Справочник кофемашин</nav><h1>Справочник ошибок кофемашин</h1><p>Выберите производителя. Расшифровки зависят от серии и модели; часть материалов требует дополнительной сверки с заводской документацией.</p><div className="guide-grid">{errorBrands.map(b=><Link key={b.slug} href={guidePath(b.slug)}><strong>{b.brand}</strong><span>{b.entries.length} записей</span></Link>)}</div><h2>Поиск по коду или модели</h2><ApplianceErrorSearch groups={coffeeSearchGroups} example="E01, Error 8, General Alarm"/></GuideShell>}
