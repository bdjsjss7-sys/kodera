import { ManualLibraryLink } from "@/components/ManualLibraryLink";
import { ArticleCards } from "@/components/ArticleCards";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowDown, ArrowRight, BookOpen, MapPin, Menu, Phone, Wrench } from "lucide-react";
import { phone, phoneDisplay, applianceTypes, cities } from "@/lib/catalog";
import styles from "./home.module.css";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  icons: { icon: "/brand/codera-icon.svg" },
};

const navigation = [
  ["#services", "Услуги"],
  ["/spravochnik/kofemashiny/", "Справочник"],
  ["/instrukcii/", "Инструкции"],
] as const;

const published = new Set([
  "remont-kofemashin", "remont-stiralnyh-mashin", "remont-posudomoechnyh-mashin",
  "remont-sushilnyh-mashin", "remont-robotov-pylesosov", "remont-pylesosov",
  "remont-duhovyh-shkafov", "remont-varochnyh-paneley", "remont-elektroplit",
  "remont-gazovyh-plit", "remont-vytyazhek",
]);

export default function Home() {
  return (
    <main className={styles.page}>
      <div className={styles.dark}>
        <header className={styles.header}>
          <div className={styles.shell + " " + styles.headerInner}>
            <Link href="/" className={styles.brand} aria-label="Codera — главная">
              <Image src="/brand/codera-horizontal-dark.svg" width={265} height={76} alt="" loading="eager" unoptimized />
            </Link>
            <nav className={styles.desktopNav} aria-label="Главная навигация">
              {navigation.map(([href, label]) => <Link key={href} href={href}>{label}</Link>)}
            </nav>
            <div className={styles.headerActions}>
              <a className={styles.headerPhone} href={`tel:${phone}`} aria-label={`Позвонить: ${phoneDisplay}`}>
                <Phone size={17} aria-hidden="true" /><span>{phoneDisplay}</span>
              </a>
              <details className={styles.mobileMenu}>
                <summary aria-label="Меню"><Menu size={23} aria-hidden="true" /></summary>
                <nav aria-label="Мобильная навигация">
                  {navigation.map(([href, label]) => <Link key={href} href={href}>{label}</Link>)}
                </nav>
              </details>
            </div>
          </div>
        </header>

        <section className={styles.shell + " " + styles.hero} aria-labelledby="home-title">
          <div className={styles.heroCopy}>
            <span className={styles.location}><MapPin size={16} aria-hidden="true" /> Гродно, Беларусь</span>
            <h1 id="home-title">Ремонт бытовой техники <em>на дому</em></h1>
            <p>Выберите свою технику, чтобы узнать об услуге и связаться с мастером. Для поиска по модели и коду ошибки есть отдельные справочники.</p>
            <div className={styles.heroActions}>
              <a className={styles.primary} href="#services">Выбрать технику <ArrowDown size={18} aria-hidden="true" /></a>
              <a className={styles.secondary} href={`tel:${phone}`}><Phone size={17} aria-hidden="true" /> Позвонить</a>
            </div>
          </div>
          <div className={styles.media}>
            <div className={styles.mediaMain}>
              <Image src="/codera-washer-hero.webp" alt="Стиральная машина с фронтальной загрузкой" fill loading="eager" fetchPriority="high" sizes="(max-width: 700px) 57vw, (max-width: 1500px) 30vw, 440px" />
            </div>
            <div className={styles.mediaSmall}>
              <Image src="/coffee-hero-hq.webp" alt="Автоматическая кофемашина" fill loading="eager" sizes="(max-width: 700px) 34vw, (max-width: 1500px) 19vw, 275px" />
            </div>
            <div className={styles.mediaSmall}>
              <Image src="/codera-robot-hero.webp" alt="Робот-пылесос рядом с базой" fill loading="eager" sizes="(max-width: 700px) 34vw, (max-width: 1500px) 19vw, 275px" />
            </div>
          </div>
        </section>
      </div>

      <section id="services" className={styles.shell + " " + styles.section}>
        <header className={styles.sectionHeading}><h2>Выберите технику</h2><p>Откройте страницу услуги, чтобы посмотреть условия ремонта в Гродно.</p></header>
        <div className={styles.grid}>
          {applianceTypes.map(([slug, name]) => published.has(slug)
            ? <Link className={styles.tile} key={slug} href={`/grodno/${slug}/`}><Wrench size={19} aria-hidden="true" /><strong>{name}</strong><ArrowRight size={17} aria-hidden="true" /></Link>
            : <div className={styles.tile} key={slug}><Wrench size={19} aria-hidden="true" /><strong>{name}</strong><span>Готовится</span></div>)}
        </div>
      </section>

      <section className={styles.geography}>
        <div className={styles.shell + " " + styles.section}>
          <header className={styles.sectionHeading}><h2>Города Беларуси</h2><p>Сейчас услуги представлены в Гродно. Другие города — в планах развития.</p></header>
          <ul className={styles.cityGrid}>
            {cities.map(city => <li key={city.slug}><MapPin size={17} aria-hidden="true" />{city.name}{city.slug === "grodno" && <a href="#services">К услугам <ArrowRight size={15} aria-hidden="true" /></a>}</li>)}
          </ul>
        </div>
      </section>

      <section className={styles.shell + " " + styles.section}>
        <header className={styles.sectionHeading}><h2>Справочники неисправностей</h2><p>Коды ошибок, их значения и безопасные проверки.</p></header>
        <div className={styles.grid}>
          <Link className={styles.tile} href="/spravochnik/kofemashiny/"><BookOpen size={19} aria-hidden="true" /><strong>Кофемашины</strong><ArrowRight size={17} aria-hidden="true" /></Link>
          <Link className={styles.tile} href="/spravochnik/posudomoechnye-mashiny/"><BookOpen size={19} aria-hidden="true" /><strong>Посудомоечные машины</strong><ArrowRight size={17} aria-hidden="true" /></Link>
        </div>
      </section>
      <ManualLibraryLink />
      <ArticleCards />
      <footer className={styles.footer}><div className={styles.shell}><Image src="/brand/codera-horizontal-dark.svg" width={265} height={76} alt="Codera" loading="eager" unoptimized /><a href={`tel:${phone}`}>{phoneDisplay}</a></div></footer>
    </main>
  );
}
