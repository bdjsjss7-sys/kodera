import Link from "next/link";
import {phone,phoneDisplay} from "@/lib/catalog";
import {coffeeServicePath} from "@/lib/seo";
export function GuideShell({children}:{children:React.ReactNode}) {
 return <main className="coffee-guide"><header className="guide-header"><Link href="/">Codera</Link><Link href={coffeeServicePath}>Ремонт в Гродно</Link><a href={`tel:${phone}`}>{phoneDisplay}</a></header><div className="guide-container">{children}<aside className="guide-call"><h2>Нужна диагностика кофемашины в Гродно?</h2><p>Сообщите модель и точный текст ошибки. Стоимость согласуется до ремонта.</p><a className="btn primary" href={`tel:${phone}`}>Позвонить мастеру</a><Link href={coffeeServicePath}>Услуги и цены</Link></aside></div></main>;
}
