import { ServiceArticlePhoto } from "@/components/ServiceArticlePhoto";
import { ServiceGuidePhoto } from "./ServiceGuidePhoto";
import {articlePath,articles,categoryInfo} from "@/lib/articles";
import {waterExpertScenarios} from "@/lib/expert-content/water-guide";
import {airExpertScenarios} from "@/lib/expert-content/air-guide";
import {KitchenExpertGuide} from "@/components/KitchenExpertGuide";
import {steamExpertScenarios} from "@/lib/expert-content/steam-guide";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, ClipboardList, MapPin, Menu, Phone, SearchCheck } from "lucide-react";
import { CoderaWordmark } from "@/components/CoderaWordmark";
import { LocalBrandLogo } from "@/components/LocalBrandLogo";
import { RemainingEstimate, RemainingModels } from "@/components/RemainingTools";
import { phone, phoneDisplay } from "@/lib/catalog";
import { servicePath } from "@/lib/service-registry";
import { absoluteUrl, serializeJsonLd, socialMetadata } from "@/lib/seo";
import { findBrandLogo } from "@/lib/brand-library";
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

export function Header() {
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

type VisualContext = { section: RemainingSection; art: "steam" | "air" | "water" };

function EquipmentPhoto({ art, image, className }: { art: VisualContext["art"]; image: number; className?: string }) {
  return <div className={`${styles.equipmentPhoto} ${className ?? ""}`}>
    <Image src={`/service-editorial/${art}-${image}.webp`} alt="" fill sizes="(max-width: 720px) 90vw, (max-width: 1100px) 45vw, 410px" />
  </div>;
}

function ServiceFrame({ section, art, children }: VisualContext & { children: React.ReactNode }) {
  return <div className={styles.page} data-equipment={art}><Header /><main>
    <section className={`${styles.hero} ${styles[art]}`}>
      <Image src={`/service-editorial/${art}-hero.webp`} alt="" fill fetchPriority="high" loading="eager" sizes="100vw" />
      <div className={styles.wrap}>
        <Crumbs section={section} />
        <p className={styles.location}><MapPin size={16} aria-hidden="true" /> Гродно · справочный раздел</p>
        <h1>{section.title} <em>в Гродно</em></h1>
        <p>{section.intro}</p>
        <div className={styles.actions}>
          <a className={styles.primary} href={`tel:${phone}`}><Phone size={18} aria-hidden="true" /> Уточнить условия</a>
          <a className={styles.outline} href="#diagnostics">Выбрать симптом <ArrowDown size={16} aria-hidden="true" /></a>
        </div>
      </div>
    </section>
    <div className={styles.features}><ul className={styles.wrap}>
      <li><MapPin size={20} aria-hidden="true" /> Возможность выезда по адресу уточняется</li>
      <li><SearchCheck size={20} aria-hidden="true" /> Диагностика по точной модели и симптомам</li>
      <li><ClipboardList size={20} aria-hidden="true" /> Согласование работ и цены в BYN</li>
    </ul></div>
    {children}
    <Contact label={section.label} />
  </main><footer className={styles.footer}><div className={styles.wrap}><Link href="/"><CoderaWordmark /></Link><Link href="/#services">Все направления</Link><Link href="/#resources">Справочные материалы</Link></div></footer></div>;
}

function ServiceBrands({ section }: {section: RemainingSection}) {
  const brands = [...new Set(section.models.map(model => model.brand))].sort((a, b) => a.localeCompare(b, "ru"));
  const withLogos = brands.filter(brand => findBrandLogo(brand));
  const other = brands.filter(brand => !findBrandLogo(brand));
  return <section className={styles.brandBand}><div className={`${styles.wrap} ${styles.section}`}>
    <div className={styles.sectionHeader}>
      <h2>Производители в каталоге</h2><p>{brands.length} марок · подбирайте технику по полной маркировке</p>
    </div>
    {!!withLogos.length && <ul className={styles.brands}>{withLogos.map(name => <li key={name}><LocalBrandLogo name={name} /></li>)}</ul>}
    {!!other.length && <details className={styles.otherBrands}>
      <summary>Другие производители в каталоге · {other.length}</summary>
      <ul>{other.map(name => <li key={name}>{name}</li>)}</ul>
    </details>}
  </div></section>;
}

type EquipmentType = RemainingSection["types"][number];

function TypeCard({ type, art, image }: { type: EquipmentType; art: VisualContext["art"]; image?: number }) {
  return <li className={styles.typeCard}>
    {image && <EquipmentPhoto art={art} image={image} />}
    <div><h3>{type[1]}</h3><p>{type[2]}</p></div>
  </li>;
}

function Diagnostics({ section, art, image, title }: VisualContext & { image: number; title: string }) {
  return <section className={styles.darkBand} id="diagnostics"><div className={`${styles.wrap} ${styles.section}`}>
    <div className={styles.sectionHeader}><h2>{title}</h2><Link href={section.guide}>Все материалы диагностики <ArrowUpRight size={17} aria-hidden="true" /></Link></div>
    <div className={styles.diagnosticGrid}>
      <EquipmentPhoto art={art} image={image} />
      <ul>{section.faults.map(item => <li key={item.id}>
        <Link href={`${section.guide}#${item.id}`}>{item.title}<ArrowUpRight size={16} aria-hidden="true" /></Link>
      </li>)}</ul>
    </div>
    <p className={styles.notice}>{section.safety}</p>
  </div></section>;
}

function WorkList({ section, art, images }: VisualContext & { images: [number, number] }) {
  return <section className={styles.workBand}><div className={`${styles.wrap} ${styles.section} ${styles.workLayout}`}>
    <div><h2>Какие работы могут потребоваться</h2>
      <dl className={styles.workList}>{section.works.map(([title, detail]) => <div key={title}><dt>{title}</dt><dd>{detail}</dd></div>)}</dl>
    </div>
    <div className={styles.workPhotos}>{images.map(image => <EquipmentPhoto key={image} art={art} image={image} />)}</div>
  </div></section>;
}

function Estimate({ section }: { section: RemainingSection }) {
  return <section className={styles.estimateBand} id="prices"><div className={`${styles.wrap} ${styles.section} ${styles.estimateLayout}`}>
    <div><h2>Как уточнить стоимость</h2><p>Стоимость в BYN, комплектующие и условия выезда согласуются после уточнения модели и результатов диагностики.</p></div>
    <RemainingEstimate faults={section.faults} guide={section.guide} types={section.types} />
  </div></section>;
}

function Catalog({ section }: { section: RemainingSection }) {
  return <section className={`${styles.wrap} ${styles.section}`} id="models">
    <div className={styles.sectionHeader}><h2>Каталог моделей</h2><p>{section.models.length} обозначений из каталогов и технических источников.</p></div>
    <RemainingModels models={section.models} types={section.types} />
  </section>;
}

function ServiceEditorial({ section, art, image }: VisualContext & { image: number }) {
  return <section className={styles.editorialBand} id="manuals"><div className={`${styles.wrap} ${styles.section}`}>
    <div className={styles.editorialIntro}>
      <EquipmentPhoto art={art} image={image} />
      <div><h2>Инструкции и уход</h2><p>Подбирайте руководство по маркировке прибора. В библиотеке подтверждённые документы отделены от поисковых ссылок.</p>
        <Link href={remainingLibraryPaths[section.slug]}>Открыть библиотеку <ArrowUpRight size={17} aria-hidden="true" /></Link>
      </div>
    </div>
    <ServiceGuidePhoto category={section.slug === "remont-parogeneratorov" ? "steam" : section.slug === "remont-kondicionerov" ? "air" : "water"} />
    <div className={styles.editorialArticles}>{articles.filter(a=>servicePath(section.slug)==="/grodno/"+categoryInfo(a.category)[2]+"/").map(a=><article key={a.slug}><ServiceArticlePhoto slug={a.slug} /><h3><Link href={articlePath(a)}>{a.title}</Link></h3><p>{a.description}</p><Link href={articlePath(a)}>Читать материал →</Link></article>)}{section.articles.map(([title, body]) => <article key={title}><h3>{title}</h3><p>{body}</p></article>)}</div>
  </div></section>;
}

function ServiceFAQ({ section }: { section: RemainingSection }) {
  return <section className={styles.darkBand}><div className={`${styles.wrap} ${styles.section} ${styles.faqLayout}`}>
    <div><h2>Как согласовывается ремонт</h2>
      <ol className={styles.steps}><li>Подготовьте модель и описание симптома.</li><li>Согласуйте формат диагностики и доступ к прибору.</li><li>Уточните стоимость, детали и гарантию на согласованные работы.</li></ol>
      <h3>Гарантийные условия</h3><p>Срок и объём гарантии зависят от вида работ и деталей. Условия уточняются при согласовании.</p>
    </div>
    <div><h2>Частые вопросы</h2><div className={styles.faq}>{section.faq.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></div>
  </div></section>;
}

export function SteamService({ section }: { section: RemainingSection }) {
  const props = { section, art: "steam" as const };
  const photos = [1, 3, 2, 4, 5];
  return <ServiceFrame {...props}>
    <div className={styles.wrap}><aside id="steam-recall" className={styles.notice} aria-label="Отзывная кампания Philips"><h2>Проверьте отзывную кампанию Philips PerfectCare</h2><p>Versuni сообщила о производственном дефекте бойлера у отдельных партий серий PerfectCare 8000, 9000 и Elite, связанном с риском ожогов. Это не означает отзыв всех изделий этих серий. Сверьте точную модель и серийную маркировку на официальной странице для вашего региона.</p><p>При совпадении или сомнении прекратите эксплуатацию, безопасно отключите прибор, дайте ему остыть и обратитесь к производителю до обычной заявки на ремонт.</p><a href="https://www.versunihome.ru/Recall/Index" rel="noopener noreferrer">Официальное уведомление Versuni и контакты для Беларуси</a></aside></div>
    <ServiceBrands section={section} />
    <section className={`${styles.wrap} ${styles.section}`}>
      <h2>Паровые станции, утюги и гладильные системы</h2>
      <ul className={`${styles.typeGrid} ${styles.steamTypes}`}>{section.types.map((type, i) => <TypeCard key={type[0]} type={type} art="steam" image={photos[i]} />)}</ul>
    </section>
    <Diagnostics {...props} image={7} title="Пар пропал, нагрев изменился или появилась течь?" />
    <div className={styles.wrap}><KitchenExpertGuide title="Как различить конденсат, подачу пара и признаки утечки" scenarios={steamExpertScenarios} manuals={remainingLibraryPaths[section.slug]} safetyText="Не открывайте горячий бойлер и не отсоединяйте шланги. Не используйте прибор при неконтролируемом выходе пара."/></div>
    <WorkList {...props} images={[6, 8]} />
    <Estimate section={section} />
    <Catalog section={section} />
    <ServiceEditorial {...props} image={9} />
    <ServiceFAQ section={section} />
  </ServiceFrame>;
}

export function AirService({ section }: { section: RemainingSection }) {
  const props = { section, art: "air" as const };
  const photos: Record<string, number> = { wall: 1, portable: 3, multi: 2, outdoor: 6, other: 4 };
  return <ServiceFrame {...props}>
    <section className={`${styles.wrap} ${styles.section} ${styles.airTypes}`}>
      <div><h2>Внутренний блок, наружный блок или моноблок?</h2><p>Выберите конструкцию прибора. Для сплит-систем подготовьте маркировку обоих блоков.</p></div>
      <ul className={styles.typeGrid}>{section.types.map(type => <TypeCard key={type[0]} type={type} art="air" image={photos[type[0]]} />)}</ul>
    </section>
    <Diagnostics {...props} image={7} title="Диагностика по работе блоков и индикации" />
    <div className={styles.wrap}><KitchenExpertGuide title="Как различить проблемы дренажа, режимов и отвода тепла" scenarios={airExpertScenarios} manuals={remainingLibraryPaths[section.slug]} safetyText="Не вскрывайте холодильный контур, не ищите утечку огнём и не осматривайте блок на высоте. При подозрении на утечку прекратите эксплуатацию и обратитесь к специалисту."/></div>
    <ServiceBrands section={section} />
    <Catalog section={section} />
    <WorkList {...props} images={[5, 8]} />
    <Estimate section={section} />
    <ServiceEditorial {...props} image={9} />
    <ServiceFAQ section={section} />
  </ServiceFrame>;
}

export function WaterService({ section }: { section: RemainingSection }) {
  const props = { section, art: "water" as const };
  const photos = [1, 3, 4];
  return <ServiceFrame {...props}>
    <Diagnostics {...props} image={7} title="Вода не нагревается или прибор отключается?" />
    <div className={styles.wrap}><KitchenExpertGuide title="Как различить проблемы электрического и косвенного нагрева" scenarios={waterExpertScenarios} manuals={remainingLibraryPaths[section.slug]} customSafety={section.safety}/></div>
    <section className={`${styles.wrap} ${styles.section}`}>
      <div className={styles.sectionHeader}><h2>Виды водонагревателей</h2><p>Полная маркировка помогает различить способ нагрева и исполнение прибора.</p></div>
      <ul className={`${styles.typeGrid} ${styles.waterTypes}`}>{section.types.map((type, i) => <TypeCard key={type[0]} type={type} art="water" image={photos[i]} />)}</ul>
    </section>
    <WorkList {...props} images={[5, 6]} />
    <Estimate section={section} />
    <ServiceBrands section={section} />
    <Catalog section={section} />
    <ServiceEditorial {...props} image={9} />
    <ServiceFAQ section={section} />
  </ServiceFrame>;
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
      <Link href={`${servicePath(section.slug)}#models`}>Перейти к каталогу моделей</Link><p><Link href={`${servicePath(section.slug)}#expert-guide`}>Сравнить похожие симптомы и прочитать статьи</Link></p>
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
    <p>{section.models.length} записей каталога · {manuals.length} записей с документом (включая краткие руководства) · {documents.size} уникальных ссылок</p>
    <h2>Подтверждённые документы</h2>
    {documents.size ? <ul className={styles.faults}>{Array.from(documents, ([url, document]) => (
      <li key={url}><a href={url}>{document.label}</a><p>{document.models.join(", ")}</p></li>
    ))}</ul> : <p>Прямые ссылки появятся после сверки документа с точной маркировкой модели.</p>}
    <h2>Поиск по моделям</h2>
    <RemainingModels models={section.models} types={section.types} />
    <Link href={servicePath(section.slug)}>Условия обслуживания и диагностика</Link>
  </main></div>;
}
