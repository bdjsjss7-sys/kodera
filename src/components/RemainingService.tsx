import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, ClipboardList, MapPin, Menu, SearchCheck } from "lucide-react";
import { CoderaWordmark } from "@/components/CoderaWordmark";
import { LocalBrandLogo } from "@/components/LocalBrandLogo";
import { RemainingEstimate, RemainingModels } from "@/components/RemainingTools";
import { phone, phoneDisplay } from "@/lib/catalog";
import { servicePath } from "@/lib/service-registry";
import { absoluteUrl, serializeJsonLd, socialMetadata } from "@/lib/seo";
import { remainingLibraryPaths, type RemainingSection } from "@/lib/remaining-types";
import styles from "./remaining-service.module.css";

const hero = (section: RemainingSection) => `/new-services/${section.slug}.webp`;

export function remainingMetadata(section: RemainingSection, guide = false) {
  const title = guide ? `Диагностика: ${section.label.toLowerCase()}` : `${section.title} в Гродно`;
  return {
    ...socialMetadata(guide ? section.guide : servicePath(section.slug), title, section.intro, hero(section)),
    title, description: guide ? `Симптомы и безопасные действия: ${section.label.toLowerCase()}. Когда нужна профессиональная диагностика.` : section.intro,
    robots: { index: false, follow: true },
  };
}

function Header() {
  const links = [[ "/#services", "Услуги"], ["/#resources", "Справочники"], ["/instrukcii/", "Инструкции"]];
  return <header className={styles.header}><div className={styles.wrap}>
    <Link href="/"><CoderaWordmark /></Link>
    <nav aria-label="Навигация Codera">{links.map(([href, label]) => <Link key={href} href={href}>{label}</Link>)}</nav>
    <a href={`tel:${phone}`}>{phoneDisplay}</a>
    <details className={styles.mobileMenu}>
      <summary aria-label="Меню"><Menu size={21} aria-hidden="true" /></summary>
      <nav aria-label="Мобильная навигация">{links.map(([href, label]) => <Link key={href} href={href}>{label}</Link>)}</nav>
    </details>
  </div></header>;
}

function Crumbs({section, guide = false}: {section: RemainingSection; guide?: boolean}) {
  const list = [
    { name: "Главная", href: "/" },
    { name: section.label, href: servicePath(section.slug) },
    ...(guide ? [{ name: "Диагностика", href: section.guide }] : []),
  ];
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html: serializeJsonLd({
      "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: list.map(({name, href}, index) =>
        ({ "@type": "ListItem", position: index + 1, name, item: absoluteUrl(href) }))
    })}} />
    <nav className={styles.crumbs} aria-label="Хлебные крошки">{list.map(({name, href}, index) =>
      index === list.length - 1 ? <span key={href} aria-current="page">{name}</span> : <Link key={href} href={href}>{name}</Link>
    )}</nav>
  </>;
}

function Contact({ label }: { label: string }) {
  return <section className={styles.contact} id="contacts"><div className={styles.wrap}>
    <div><h2>Уточните условия обслуживания</h2><p>{label}. Назовите мастеру марку, модель и симптом. Подтвердите возможность выезда по вашему адресу, стоимость и гарантийные условия до согласования работ.</p></div>
    <a className={styles.primary} href={`tel:${phone}`}>{phoneDisplay}</a>
  </div></section>;
}

export function RemainingService({section}: {section: RemainingSection}) {
  const brands = [...new Set(section.models.map(model => model.brand))].sort();
  return <div className={styles.page}><Header /><main>
    <section className={styles.hero}><div className={styles.wrap}>
      <div><Crumbs section={section} /><p className={styles.location}><MapPin size={16} aria-hidden="true" /> Гродно · справочный раздел</p>
        <h1>{section.title} <em>в Гродно</em></h1><p>{section.intro}</p>
        <div className={styles.actions}><a className={styles.primary} href="#contacts">Уточнить условия</a><a className={styles.outline} href="#diagnostics">Выбрать симптом <ArrowDown size={16} aria-hidden="true" /></a></div>
      </div>
      <div className={styles.photo}><Image src={hero(section)} alt={section.label} fill loading="eager" fetchPriority="high" sizes="(max-width: 720px) 94vw, 40vw" /></div>
    </div></section>
    <div className={styles.features}><ul className={styles.wrap}>
      <li><MapPin size={20} aria-hidden="true" /> Возможность выезда по адресу уточняется</li>
      <li><SearchCheck size={20} aria-hidden="true" /> Диагностика по точной модели и симптомам</li>
      <li><ClipboardList size={20} aria-hidden="true" /> Согласование работ и цены в BYN</li>
    </ul></div>
    <section className={`${styles.wrap} ${styles.section}`} aria-labelledby="types-heading"><h2 id="types-heading">Типы техники</h2>
      <ul className={styles.cards}>{section.types.map(([id, title, copy]) => <li key={id}><h3>{title}</h3><p>{copy}</p></li>)}</ul>
      <h2>Производители в каталоге</h2><ul className={styles.brands}>{brands.map(name => <li key={name}><LocalBrandLogo name={name} /></li>)}</ul>
    </section>
    <section className={styles.band} id="diagnostics"><div className={`${styles.wrap} ${styles.section}`}>
      <h2>Распространённые неисправности</h2><p className={styles.notice}>{section.safety}</p>
      <ul className={styles.faults}>{section.faults.map(item => <li key={item.id}><Link href={`${section.guide}#${item.id}`}>{item.title}<ArrowUpRight size={17} aria-hidden="true" /></Link></li>)}</ul>
      <Link href={section.guide}>Все материалы диагностики <ArrowUpRight size={17} aria-hidden="true" /></Link>
    </div></section>
    <section className={`${styles.wrap} ${styles.section}`} id="models"><h2>Каталог моделей</h2>
      <p>Подборка обозначений из каталогов и технических источников. Совместимость деталей и доступность обслуживания уточняются по полной маркировке.</p>
      <RemainingModels models={section.models} types={section.types} />
    </section>
    <section className={styles.band} id="prices"><div className={`${styles.wrap} ${styles.section}`}>
      <h2>Диагностика, работы и стоимость</h2>
      <p>Стоимость в BYN, комплектующие и условия выезда согласуются после уточнения модели и результатов диагностики.</p>
      <ul className={styles.cards}>{section.works.map(([title, detail]) => <li key={title}><h3>{title}</h3><p>{detail}</p></li>)}</ul>
      <RemainingEstimate faults={section.faults} guide={section.guide} types={section.types} />
    </div></section>
    <section className={`${styles.wrap} ${styles.section}`} id="manuals"><h2>Инструкции</h2>
      <p>В библиотеке собраны подтверждённые руководства и источники для поиска документации по маркировке.</p>
      <Link href={remainingLibraryPaths[section.slug]}>Открыть библиотеку для этой техники</Link>
      <h2>Полезные материалы</h2><div className={styles.cards}>{section.articles.map(([title, body]) => <article key={title}><h3>{title}</h3><p>{body}</p></article>)}</div>
    </section>
    <section className={styles.band}><div className={`${styles.wrap} ${styles.section}`}><h2>Как согласовывается ремонт</h2>
      <ol className={styles.steps}><li>Подготовьте модель и описание симптома.</li><li>Согласуйте формат диагностики и доступ к прибору.</li><li>Уточните стоимость, детали и гарантию на согласованные работы.</li></ol>
      <h2>Гарантийные условия</h2><p>Срок и объём гарантии зависят от вида работ и деталей. Условия уточняются при согласовании.</p>
      <h2>Частые вопросы</h2><div className={styles.faq}>{section.faq.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
    </div></section>
    <Contact label={section.label} />
  </main><footer className={styles.footer}><div className={styles.wrap}><Link href="/"><CoderaWordmark /></Link><Link href="/#services">Все направления</Link><Link href="/#resources">Справочные материалы</Link></div></footer></div>;
}

export function RemainingGuide({section}: {section: RemainingSection}) {
  return <div className={styles.page}><Header /><main className={`${styles.wrap} ${styles.section}`}>
    <Crumbs section={section} guide />
    <h1>Диагностика: {section.label.toLowerCase()}</h1>
    <p className={styles.notice}>{section.safety}</p>
    <ul className={styles.faults}>{section.faults.map(item => <li key={item.id}><a href={`#${item.id}`}>{item.title}</a></li>)}</ul>
    {section.faults.map(item => <article className={styles.guideItem} id={item.id} key={item.id}>
      <h2>{item.title}</h2><dl><dt>Возможная причина</dt><dd>{item.cause}</dd><dt>Что можно проверить безопасно</dt><dd>{item.safe}</dd><dt>Что уточнит специалист</dt><dd>{item.check}</dd></dl>
    </article>)}
    <section className={styles.section}><h2>Коды ошибок</h2>
      {section.codes?.length ? <ul>{section.codes.map(item => <li key={item.model + item.code}><a href={item.source}>{item.model} · {item.code}</a> — {item.meaning}</li>)}</ul>
        : <p>Расшифровка зависит от модели и серии. Запишите полное обозначение прибора, код или последовательность миганий и проверьте руководство к модели.</p>}
      <Link href={`${servicePath(section.slug)}#models`}>Перейти к каталогу моделей</Link>
    </section>
  </main><Contact label={section.label} /></div>;
}

export function remainingLibraryMetadata(section: RemainingSection) {
  const title = `Инструкции: ${section.label.toLowerCase()}`;
  const description = `Поиск моделей и доступные документы по теме «${section.label.toLowerCase()}». Подбор по маркировке и производителю.`;
  return { ...socialMetadata(remainingLibraryPaths[section.slug], title, description, hero(section)), title, description, robots: { index: false, follow: true } };
}

export function RemainingLibrary({ section }: { section: RemainingSection }) {
  const manuals = section.models.filter(model => model.manual);
  const documents = new Map<string, { label: string; models: string[] }>();
  for (const model of manuals) {
    if (!model.manual) continue;
    const label = model.manualKind === "quick-start" ? "Краткое руководство" : "Руководство";
    const document = documents.get(model.manual) ?? { label: `${label} · ${model.language ?? "язык уточняется"}`, models: [] };
    document.models.push(`${model.brand} ${model.model}`);
    documents.set(model.manual, document);
  }
  return <div className={styles.page}><Header /><main className={`${styles.wrap} ${styles.section}`}>
    <nav className={styles.crumbs} aria-label="Хлебные крошки"><Link href="/">Главная</Link><Link href="/instrukcii/">Инструкции</Link><span aria-current="page">{section.label}</span></nav>
    <h1>Инструкции: {section.label.toLowerCase()}</h1>
    <p>Подбирайте руководство по полному обозначению. В карточках ссылки на руководство и на источник модели различаются.</p>
    <p>{section.models.length} записей каталога · {manuals.length} моделей с подтверждённым руководством · {documents.size} уникальных документов</p>
    <h2>Подтверждённые документы</h2>
    {documents.size ? <ul className={styles.faults}>{Array.from(documents, ([url, document]) => (
      <li key={url}><a href={url}>{document.label}</a><p>{document.models.join(", ")}</p></li>
    ))}</ul> : <p>Прямые ссылки появятся после сверки документа с точной маркировкой модели.</p>}
    <h2>Поиск по моделям</h2>
    <RemainingModels models={section.models} types={section.types} />
    <Link href={servicePath(section.slug)}>Условия обслуживания и диагностика</Link>
  </main></div>;
}
