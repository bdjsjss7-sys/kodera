import { ServiceArticlePhoto } from "@/components/ServiceArticlePhoto";
import { ServiceGuidePhoto } from "./ServiceGuidePhoto";
import {journalCareB} from "@/lib/expert-content/journal-care-b";
import {electricalExpertScenarios} from "@/lib/expert-content/electrical-guide";
import {electricalExpertArticles} from "@/lib/expert-content/electrical-articles";
import {KitchenExpertGuide} from "./KitchenExpertGuide";
import {plumbingExpertScenarios} from "@/lib/expert-content/plumbing-guide";
import {plumbingExpertArticles} from "@/lib/expert-content/plumbing-articles";
import Image from "next/image";
import Link from "next/link";
import { Header } from "./RemainingService";
import { LocalBrandLogo } from "./LocalBrandLogo";
import { TradeTools } from "./TradeTools";
import { cities, phone, phoneDisplay } from "@/lib/catalog";
import { servicePath } from "@/lib/service-registry";
import { absoluteUrl, socialMetadata, serializeJsonLd } from "@/lib/seo";
import type { Trade } from "@/lib/trades/types";
import s from "./remaining-service.module.css";
import t from "./trade.module.css";

const city = cities.find((c) => c.slug === "grodno")!;
const cover = (trade: Trade) => "/trades/" + trade.slug + "/hero.webp";
export function tradeMetadata(trade: Trade) {
  const title =
    trade.title +
    " " +
    city.inCity +
    " — " +
    (trade.slug === "uslugi-elektrika"
      ? "проводка, щиты и освещение"
      : "монтаж, засоры и протечки");
  return {
    ...socialMetadata(
      servicePath(trade.slug),
      title,
      trade.intro,
      cover(trade),
    ),
    title,
    description: trade.intro,
    robots: { index: false, follow: true },
  };
}
export function TradePage({ trade }: { trade: Trade }) {
  const url = absoluteUrl(servicePath(trade.slug));
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        url,
        name: trade.title,
        description: trade.intro,
        areaServed: city.name,
        provider: { "@type": "Organization", name: "Codera", telephone: phone },
        image: absoluteUrl(cover(trade)),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Главная",
            item: absoluteUrl("/"),
          },
          { "@type": "ListItem", position: 2, name: trade.title, item: url },
        ],
      },
    ],
  };
  return (
    <div className={s.page}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(schema) }}
      />
      <Header />
      <main>
        <section className={s.hero + " " + s.water}>
          <Image
            src={cover(trade)}
            alt={trade.hero}
            fill
            preload
            sizes="100vw"
          />
          <div className={s.wrap}>
            <nav className={s.crumbs} aria-label="Хлебные крошки">
              <Link href="/">Главная</Link>
              <span aria-current="page">{trade.title}</span>
            </nav>
            <h1>
              {trade.title} <em>{city.inCity}</em>
            </h1>
            <p>{trade.intro}</p>
            <div className={s.actions}>
              <a className={s.primary} href="#jobs">
                Подобрать услугу ↓
              </a>
              <a className={s.outline} href="#diagnosis">
                Найти симптом
              </a>
              <a className={s.outline} href="#expert-guide">Сравнить симптомы</a>
              <a className={s.outline} href="#trade-emergency">Аварийные действия</a>
              <a className={s.outline} href="#contact">
                Заявка
              </a>
            </div>
          </div>
        </section>
        {trade.slug==="uslugi-santehnika"&&<section id="trade-emergency" className={s.wrap+" "+t.emergency} aria-label="Аварийные действия"><h2>Если вода заливает помещение</h2><p>{trade.safety} При угрозе жизни или пожаре звоните 112 из безопасного места. Общий стояк и неизвестные краны не разбирайте.</p><div className={t.emergencyLinks}><a href="tel:115">Диспетчерская ЖКХ 115</a><a href="tel:112">Экстренная служба 112</a><a href="https://grodno-oktjabrskij.rajon.by/spravka/zhkh/">Контакты ЖЭС Гродно</a></div></section>}
        {trade.slug==="uslugi-elektrika"&&<section id="trade-emergency" className={s.wrap+" "+t.emergency} aria-label="Аварийные действия"><h2>Искрение, дым или удар током — не обычная заявка</h2><p>{trade.safety} При поражении человека током не прикасайтесь к нему, пока опасное напряжение не устранено. Вызовите 112 из безопасного места. Не тушите электрическое оборудование водой.</p><div className={t.emergencyLinks}><a href="tel:112">Экстренная служба 112</a><a href="tel:144">Нарушение работы электросетей 144</a><a href="tel:115">Диспетчерская ЖКХ 115</a><a href="https://t.me/s/grodnoenergo_official/2596">Информация Гродноэнерго</a><a href="https://mchs.gov.by/glavnoe/bud-gotov/473014/">Рекомендации МЧС</a></div></section>}
        <TradeTools trade={trade}>
          {trade.slug==="uslugi-santehnika"&&<div className={s.wrap}><KitchenExpertGuide title="Как различить протечку, проблему подачи и засор" scenarios={plumbingExpertScenarios} customSafety={trade.safety}/><section id="trade-articles" className={s.section}><h2>Полезные материалы по сантехнике</h2><ServiceGuidePhoto category="plumbing" /><div className={s.editorialArticles}>{[...journalCareB.filter(a=>a.category==="plumbing"),...plumbingExpertArticles].map(a=><article key={a.slug}><ServiceArticlePhoto slug={a.slug} /><h3><Link href={"/poleznoe/"+a.slug+"/"}>{a.title}</Link></h3><p>{a.description}</p></article>)}</div></section></div>}
          {trade.slug==="uslugi-elektrika"&&<div className={s.wrap}><KitchenExpertGuide title="Как различить проблемы защиты, питания и освещения" scenarios={electricalExpertScenarios} customSafety={trade.safety}/><section id="trade-articles" className={s.section}><h2>Полезные материалы по электрике</h2><ServiceGuidePhoto category="electrical" /><div className={s.editorialArticles}>{[...journalCareB.filter(a=>a.category==="electrical"),...electricalExpertArticles].map(a=><article key={a.slug}><ServiceArticlePhoto slug={a.slug} /><h3><Link href={"/poleznoe/"+a.slug+"/"}>{a.title}</Link></h3><p>{a.description}</p></article>)}</div></section></div>}
          <section className={s.brandBand}>
            <div className={s.wrap + " " + s.section}>
              {trade.slug === "uslugi-elektrika" ? <><h2>Подготовка к электромонтажу</h2><p>До обращения уточните расположение точек, параметры техники и доступ к существующим линиям.</p><div className={s.editorialArticles}>{trade.groups.filter((_, i) => [0,1,9,11].includes(i)).map(([name,,tip]) => <article key={name}><h3>{name}</h3><p>{tip}</p><a href="#jobs">Выбрать работу →</a></article>)}</div></> : <><h2>Производители подключаемой техники</h2>
              <p>
                Для проверки совместимости назовите марку и полный код модели с
                заводской таблички.
              </p>
              <ul className={s.brands}>
                {trade.brands.map((name) => (
                  <li key={name}>
                    <LocalBrandLogo name={name} />
                  </li>
                ))}
              </ul></>}
            </div>
          </section>
          <section className={s.wrap + " " + s.section}>
            <h2>От обращения до проверки</h2>
            <div className={s.editorialArticles}>
              {trade.steps.map((step, i) => (
                <article key={step}>
                  <strong>0{i + 1}</strong>
                  <p>{step}</p>
                </article>
              ))}
            </div>
          </section>
          <section className={t.dark}>
            <div className={[s.wrap, s.section, s.faq, t.split].join(" ")}>
              <h2>Вопросы и условия гарантии</h2>
              <div>
                {trade.faq.map(([q, a]) => (
                  <details key={q}>
                    <summary>{q}</summary>
                    <p>{a}</p>
                  </details>
                ))}
              </div>
            </div>
          </section>
        </TradeTools>
        <nav className={s.wrap + " " + s.section} aria-label="Связанные услуги">
          <h2>Смежные работы</h2>
          <div className={s.actions}>
            {trade.related.map(([slug, label]) => (
              <Link key={slug} href={"/" + city.slug + "/" + slug + "/"}>
                {label} ↗
              </Link>
            ))}
          </div>
        </nav>
      </main>
      <footer className={s.footer}>
        <div className={s.wrap}>
          <Link href="/#services">Все услуги</Link>
          <a href={"tel:" + phone}>{phoneDisplay}</a>
        </div>
      </footer>
    </div>
  );
}
