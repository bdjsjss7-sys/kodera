import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowDown, ArrowRight, ArrowUpRight, BookOpen, ClipboardList, FileText,
  MapPin, Menu, Phone, SearchCheck,
} from "lucide-react";
import { phone, phoneDisplay, applianceTypes, cities } from "@/lib/catalog";
import styles from "./home.module.css";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  icons: { icon: "/brand/codera-icon.svg" },
};

const navigation = [
  ["#services", "Услуги"],
  ["#how", "Как это работает"],
  ["#resources", "Справочники"],
] as const;

const serviceImages: Partial<Record<(typeof applianceTypes)[number][0], string>> = {
  "remont-kofemashin": "/coffee-hero-hq.webp",
  "remont-stiralnyh-mashin": "/codera-washer-hero.webp",
  "remont-posudomoechnyh-mashin": "/codera-dishwasher-hero.webp",
  "remont-sushilnyh-mashin": "/codera-dryer-hero.webp",
  "remont-duhovyh-shkafov": "/codera-oven-hero.webp",
  "remont-varochnyh-paneley": "/codera-hob-hero.webp",
  "remont-elektroplit": "/range/classic.webp",
  "remont-gazovyh-plit": "/hob/gas.webp",
  "remont-vytyazhek": "/range-hoods/hero.webp",
  "remont-robotov-pylesosov": "/codera-robot-hero.webp",
  "remont-pylesosov": "/codera-vacuum-hero.webp",
};

const brands = [
  ["Bosch", "bosch"], ["Siemens", "siemens"], ["Electrolux", "electrolux"],
  ["Miele", "miele"], ["De’Longhi", "delonghi"], ["Philips", "philips"],
] as const;

const principles = [
  [MapPin, "Выезд на дом", "Укажите адрес и тип прибора, чтобы уточнить возможность выезда."],
  [SearchCheck, "Диагностика по модели", "Модель, симптом и код ошибки помогают понять, с чего начать."],
  [ClipboardList, "Согласование работ", "До ремонта мастер объяснит, что нужно сделать, и согласует стоимость."],
] as const;

const steps = [
  ["Расскажите о поломке", "Назовите модель и опишите, как проявляется неисправность."],
  ["Согласуйте диагностику", "Уточните с мастером возможность выезда и условия обслуживания."],
  ["Примите решение", "После диагностики согласуйте работы и стоимость."],
] as const;

const resources = [
  [SearchCheck, "Справочники неисправностей", "Значения кодов ошибок и безопасные проверки.", [
    ["/spravochnik/kofemashiny/", "Кофемашины"],
    ["/spravochnik/posudomoechnye-mashiny/", "Посудомоечные машины"],
  ]],
  [BookOpen, "Библиотека инструкций", "Документы по эксплуатации и уходу за техникой.", [
    ["/instrukcii/", "Найти инструкцию"],
  ]],
  [FileText, "Полезные материалы", "Советы по эксплуатации, уходу и выбору техники.", [
    ["/poleznoe/", "Читать материалы"],
  ]],
] as const;

const telephone = `tel:${phone}`;

export default function Home() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div className={`${styles.shell} ${styles.headerInner}`}>
          <Link className={styles.brand} href="/" aria-label="Codera — главная">
            <Image src="/brand/codera-horizontal-dark.svg" width={265} height={76} alt="" loading="eager" unoptimized />
          </Link>
          <nav className={styles.desktopNav} aria-label="Главная навигация">
            {navigation.map(([href, label]) => <a key={href} href={href}>{label}</a>)}
          </nav>
          <div className={styles.headerActions}>
            <a className={styles.headerCity} href="#cities"><MapPin size={16} aria-hidden="true" /> Гродно</a>
            <a className={styles.headerPhone} href={telephone} aria-label={`Позвонить: ${phoneDisplay}`}>
              <Phone size={17} aria-hidden="true" /><span>{phoneDisplay}</span>
            </a>
            <details className={styles.mobileMenu}>
              <summary aria-label="Меню"><Menu size={23} aria-hidden="true" /></summary>
              <nav aria-label="Мобильная навигация">
                {navigation.map(([href, label]) => <a key={href} href={href}>{label}</a>)}
                <Link href="/instrukcii/">Инструкции</Link>
                <a href="#cities">Города</a>
              </nav>
            </details>
          </div>
        </div>
      </header>

      <main>
        <section className={styles.hero} aria-labelledby="home-title">
          <div className={`${styles.shell} ${styles.heroInner}`}>
            <div className={styles.heroCopy}>
              <a className={styles.location} href="#cities"><MapPin size={15} aria-hidden="true" /> Выездной сервис в Гродно</a>
              <h1 id="home-title">Ремонт<br />бытовой техники<br /><em>на дому.</em></h1>
              <p>От кофемашин до кухонных вытяжек. Выберите свою технику или обсудите поломку с мастером.</p>
              <div className={styles.heroActions}>
                <a className={styles.primary} href={telephone}>Позвонить мастеру <Phone size={17} aria-hidden="true" /></a>
                <a className={styles.secondary} href="#services">Выбрать технику <ArrowDown size={16} aria-hidden="true" /></a>
              </div>
            </div>
            <div className={styles.heroMedia}>
              <Image src="/codera-range-hero.webp" alt="Встраиваемая духовка и варочная панель в домашней кухне" fill loading="eager" fetchPriority="high" sizes="(max-width: 720px) 94vw, (max-width: 1500px) 51vw, 780px" />
            </div>
          </div>
        </section>

        <section id="services" className={`${styles.shell} ${styles.section}`}>
          <header className={styles.sectionHeading}><h2>Что нужно<br className={styles.desktopBreak} /> отремонтировать?</h2><p>Выберите вид техники, чтобы посмотреть условия ремонта, распространённые неисправности и способы связи.</p></header>
          <div className={styles.serviceGrid}>
            {applianceTypes.flatMap(([slug, name]) => {
              const source = serviceImages[slug];
              return source ? [
                <Link className={styles.service} key={slug} href={`/grodno/${slug}/`}>
                  <div className={styles.servicePhoto}>
                    <Image src={source} alt="" fill sizes="(max-width: 620px) 45vw, (max-width: 920px) 29vw, (max-width: 1500px) 23vw, 330px" />
                  </div>
                  <span className={styles.serviceLabel}><strong>{name}</strong><ArrowUpRight size={18} aria-hidden="true" /></span>
                </Link>,
              ] : [];
            })}
          </div>
        </section>

        <section className={styles.advantages} aria-labelledby="advantages-title">
          <div className={styles.shell}>
            <h2 id="advantages-title">Как устроен сервис</h2>
            <ul className={styles.principles}>
              {principles.map(([Icon, title, copy]) => <li key={title}><Icon size={24} aria-hidden="true" /><div><h3>{title}</h3><p>{copy}</p></div></li>)}
            </ul>
          </div>
        </section>

        <section id="how" className={`${styles.shell} ${styles.section} ${styles.process}`}>
          <header><h2>От обращения<br />до решения</h2><a href={telephone}><Phone size={17} aria-hidden="true" /> Связаться с мастером</a></header>
          <ol>{steps.map(([title, copy], index) => <li key={title}><span aria-hidden="true">0{index + 1}</span><div><h3>{title}</h3><p>{copy}</p></div></li>)}</ol>
        </section>

        <section className={styles.brandSection} aria-labelledby="brands-title">
          <div className={`${styles.shell} ${styles.section}`}>
            <header className={styles.sectionHeading}><h2 id="brands-title">Популярные марки</h2><p>Поддержку конкретной модели уточняйте в нужной категории техники.</p></header>
            <ul className={styles.brandGrid}>{brands.map(([name, asset]) => <li key={asset}><Image src={`/brands/${asset}.svg`} alt={name} width={120} height={44} unoptimized /></li>)}</ul>
          </div>
        </section>

        <section id="cities" className={`${styles.shell} ${styles.section} ${styles.cities}`}>
          <header className={styles.sectionHeading}><h2>Выберите город</h2><p>Сейчас выездной сервис представлен в Гродно. Остальные города — в планах развития.</p></header>
          <ul>{cities.map(city => <li key={city.slug}>
            {city.slug === "grodno"
              ? <a href="#services"><MapPin size={19} aria-hidden="true" />{city.name}<ArrowRight size={17} aria-hidden="true" /></a>
              : <span>{city.name}</span>}
          </li>)}</ul>
        </section>

        <section id="resources" className={styles.resources}>
          <div className={`${styles.shell} ${styles.section}`}>
            <header className={styles.sectionHeading}><h2>Разберитесь в неисправности</h2></header>
            <div className={styles.resourceGrid}>{resources.map(([Icon, title, copy, links]) => <article key={title}>
              <Icon size={23} aria-hidden="true" /><h3>{title}</h3><p>{copy}</p>
              <div>{links.map(([href, label]) => <Link key={href} href={href}>{label}<ArrowUpRight size={16} aria-hidden="true" /></Link>)}</div>
            </article>)}</div>
          </div>
        </section>

        <section className={styles.contact}>
          <div className={styles.shell}><div><h2>Нужен мастер?</h2><p>Подготовьте модель прибора и кратко опишите неисправность.</p></div><a href={telephone}><Phone size={21} aria-hidden="true" />{phoneDisplay}</a></div>
        </section>
      </main>

      <footer className={styles.footer}><div className={styles.shell}>
        <div><Link href="/" aria-label="Codera — главная"><Image src="/brand/codera-horizontal-dark.svg" width={265} height={76} alt="" unoptimized /></Link><p>Выездной ремонт бытовой техники в Гродно.</p></div>
        <nav aria-label="Навигация в подвале">
          <a href="#services">Услуги</a><a href="#cities">Города</a><a href="#resources">Справочники</a><Link href="/instrukcii/">Инструкции</Link>
        </nav>
        <a className={styles.footerPhone} href={telephone}>{phoneDisplay}</a>
      </div></footer>
    </div>
  );
}
