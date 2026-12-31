import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { absoluteUrl, serializeJsonLd, socialMetadata } from "@/lib/seo";
import { previewServiceSlugs, publishedServiceSlugs, servicePath } from "@/lib/service-registry";
import {
  ArrowDown, ArrowRight, ArrowUpRight, BookOpen, ClipboardList, FileText,
  MapPin, Menu, Phone, SearchCheck,
} from "lucide-react";
import { phone, phoneDisplay, applianceTypes, cities } from "@/lib/catalog";
import { ManualDirectory } from "@/components/ManualDirectory";
import { homepageBrands, homepageBrandCategories, homepageFaults, homepagePrices } from "./home-content";
import { CallPreparation, HomeBrands } from "./HomeControls";
import styles from "./home.module.css";

export const metadata: Metadata = {
  title: { absolute: "Ремонт бытовой техники на дому в Гродно | Codera" },
  description: "Codera — выездной ремонт бытовой техники в Гродно. Выберите услугу, уточните стоимость в BYN или найдите инструкцию по модели.",
  ...socialMetadata("/", "Ремонт бытовой техники на дому в Гродно | Codera", "Выездной сервис в Гродно, цены в BYN, диагностика и инструкции.", "/home/appliances.webp"),
  icons: { icon: "/brand/codera-icon.svg" },
};

const navigation = [
  ["#services", "Услуги"],
  ["#prices", "Цены"],
  ["#brands", "Марки"],
  ["#resources", "Диагностика"],
  ["/instrukcii/", "Инструкции"],
  ["/poleznoe/", "Журнал"],
] as const;

const descriptions: Record<(typeof applianceTypes)[number][0], string> = {
  "uslugi-santehnika": "Водоснабжение, монтаж и протечки",
  "uslugi-elektrika": "Проводка, освещение и защита",
  "remont-kofemashin": "Подача воды, заварочный блок и нагрев",
  "remont-stiralnyh-mashin": "Слив, отжим, протечки и нагрев",
  "remont-posudomoechnyh-mashin": "Набор воды, слив и качество мойки",
  "remont-sushilnyh-mashin": "Сушка, нагрев и отвод конденсата",
  "remont-holodilnikov": "Охлаждение, наледь и утечки воды",
  "remont-duhovyh-shkafov": "Нагрев, конвекция и управление",
  "remont-varochnyh-paneley": "Зоны нагрева и сенсорное управление",
  "remont-elektroplit": "Конфорки, переключатели и духовка",
  "remont-gazovyh-plit": "Диагностика и условия обслуживания",
  "remont-mikrovolnovok": "Нагрев, управление и вращение поддона",
  "remont-vytyazhek": "Тяга, шум, подсветка и управление",
  "remont-robotov-pylesosov": "Зарядка, движение и уборка",
  "remont-pylesosov": "Тяга, питание и электрощётки",
  "remont-parogeneratorov": "Подача пара, нагрев и протечки",
  "remont-kondicionerov": "Охлаждение, шум и отвод конденсата",
  "remont-vodonagrevateley": "Нагрев воды, протечки и индикация",
};

const serviceImages: Record<(typeof applianceTypes)[number][0], string> = {
  "uslugi-santehnika": "/trades/uslugi-santehnika/0.webp",
  "uslugi-elektrika": "/trades/uslugi-elektrika/1.webp",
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
  "remont-holodilnikov": "/refrigerators/hero.webp",
  "remont-mikrovolnovok": "/microwaves/hero.webp",
  "remont-parogeneratorov": "/new-services/remont-parogeneratorov.webp",
  "remont-kondicionerov": "/new-services/remont-kondicionerov.webp",
  "remont-vodonagrevateley": "/new-services/remont-vodonagrevateley.webp",
};

const serviceImagePositions: Partial<Record<(typeof applianceTypes)[number][0], string>> = {
  "remont-parogeneratorov": "center 27%",
  "remont-kondicionerov": "center 18%",
  "remont-vodonagrevateley": "center 77%",
};

const previewServices = new Set<(typeof applianceTypes)[number][0]>(previewServiceSlugs);
const visibleServices = new Set([...publishedServiceSlugs, ...previewServiceSlugs]);
const serviceCards = applianceTypes.filter(([slug]) => visibleServices.has(slug)).sort(([a], [b]) => Number(b.startsWith("uslugi-")) - Number(a.startsWith("uslugi-")));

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
    ["/spravochnik/roboty-pylesosy/", "Роботы-пылесосы"],
    ["/spravochnik/kuhonnye-vytyazhki/", "Вытяжки"],
    ["/spravochnik/holodilniki/", "Холодильники"],
    ["/spravochnik/mikrovolnovye-pechi/", "Микроволновые печи"],
  ]],
  [BookOpen, "Библиотека инструкций", "Документы по эксплуатации и уходу за техникой.", [
    ["/instrukcii/", "Найти инструкцию"],
    ["/instrukcii/kofemashiny/", "Руководства кофемашин"],
    ["/instrukcii/stiralnye-mashiny/", "Руководства стиральных машин"],
  ]],
  [FileText, "Полезные материалы", "Советы по эксплуатации, уходу и выбору техники.", [
    ["/poleznoe/", "Читать материалы"],
    ["/poleznoe/water-hardness/", "Жёсткость воды"],
    ["/poleznoe/milk-system-care/", "Уход за молочной системой"],
  ]],
] as const;

const faq = [
  ["Сколько стоит ремонт?", "В разделе стоимости — примеры работ из прайсов Codera. Итог зависит от модели, состояния прибора, объёма работ и необходимых деталей."],
  ["Что сообщить при обращении?", "Назовите город, тип техники, марку и модель. Опишите, когда возникла неисправность, и сообщите код ошибки, если он отображается."],
  ["Где посмотреть гарантию?", "Условия зависят от категории и выполненных работ. Они указаны на страницах соответствующих услуг. Подтвердите их при согласовании ремонта."],
  ["Можно ли обратиться по газовой плите?", "По газовым и комбинированным плитам уточняются условия диагностики. Работы с газовой частью выполняет уполномоченная организация."],
  ["Можно ли узнать точную цену по телефону?", "Мастер может обсудить направление диагностики по модели и симптомам. Точная смета зависит от того, что покажет проверка прибора."],
  ["Нужно ли заранее покупать запчасти?", "Сначала уточните совместимость с мастером. Для подбора может потребоваться полная маркировка и версия прибора."],
  ["Что входит в диагностику?", "Мастер проверяет причину сбоя по модели и симптомам, определяет возможные работы. Условия диагностики уточните при обращении."],
  ["Как договориться о выезде?", "Позвоните, назовите район и вид прибора. Мастер уточнит возможность выезда, место и время."],
  ["Нужно ли демонтировать встраиваемую технику?", "Обсудите доступ к прибору с мастером. Условия зависят от установки и вида работ."],
  ["Что делать, если на дисплее появился код?", "Запишите код вместе с моделью. В справочнике выберите тип прибора и найдите описание для своей серии."],
  ["Как найти модель прибора?", "Посмотрите заводскую табличку на корпусе или маркировку в паспорте прибора. Для поиска важны все буквы и цифры индекса."],
  ["Что делать, если робот-пылесос не заряжается?", "Запишите модель, сигнал на дисплее и укажите, когда появляется проблема. В справочнике есть диагностические материалы по зарядке и базе."],
  ["Можно ли найти руководство до обращения?", "Введите индекс модели в разделе поиска. В карточке видно, есть ли подтверждённое руководство и на каком оно языке."],
  ["Где сейчас можно вызвать мастера?", "Активная география на главной — Гродно. Возможность выезда по вашему адресу уточняется по телефону."],
] as const;

const telephone = `tel:${phone}`;

export default function Home() {
  return (
    <div className={styles.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd({
        "@context": "https://schema.org",
        "@graph": [
          { "@type": "Organization", "@id": absoluteUrl("/#organization"), name: "Codera", url: absoluteUrl("/"), logo: absoluteUrl("/brand/codera-icon.svg"), telephone: phone },
          { "@type": "WebSite", "@id": absoluteUrl("/#website"), name: "Codera", url: absoluteUrl("/"), inLanguage: "ru-BY", publisher: { "@id": absoluteUrl("/#organization") } },
        ],
      }) }} />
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
                <a href={servicePath("uslugi-santehnika")}>Сантехник</a>
                <a href={servicePath("uslugi-elektrika")}>Электрик</a>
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
              <h1 id="home-title">Ремонт бытовой техники <em>на дому в Гродно</em></h1>
              <p>Опишите поломку мастеру или найдите свою технику в каталоге. Объём работ и стоимость согласуем до ремонта.</p>
              <div className={styles.heroActions}>
                <a className={styles.primary} href="#contact">Связаться с мастером <Phone size={17} aria-hidden="true" /></a>
                <a className={styles.secondary} href="#services">Выбрать услугу <ArrowDown size={16} aria-hidden="true" /></a>
              </div>
            </div>
            <figure className={styles.heroMedia}>
              <Image src="/home/appliances.webp" alt="Стиральная машина, кофемашина и робот-пылесос в домашнем интерьере" fill loading="eager" fetchPriority="high" sizes="(max-width: 720px) 94vw, (max-width: 1500px) 50vw, 760px" />
            </figure>
          </div>
        </section>

        <section className={styles.advantages} aria-labelledby="advantages-title">
          <h2 className="sr-only" id="advantages-title">Преимущества сервиса</h2>
          <ul className={`${styles.shell} ${styles.principles}`}>
            {principles.map(([Icon, title, copy]) => <li key={title}><Icon size={22} aria-hidden="true" /><div><h3>{title}</h3><p>{copy}</p></div></li>)}
          </ul>
        </section>

        <section id="services" className={`${styles.shell} ${styles.section}`}>
          <header className={styles.sectionHeading}><h2>Услуги в Гродно</h2><p>Выберите ремонт техники, сантехнические работы или электромонтаж.</p></header>
          <div className={styles.serviceGrid}>
            {serviceCards.map(([slug, name]) => (
              <Link className={styles.service} key={slug} href={servicePath(slug)} prefetch={false}>
                <div className={styles.servicePhoto}>
                  <Image src={serviceImages[slug]} alt="" fill style={{ objectPosition: serviceImagePositions[slug] }} sizes="(max-width: 620px) 45vw, (max-width: 990px) 30vw, (max-width: 1500px) 23vw, 330px" />
                </div>
                <span className={styles.serviceLabel}>
                  <span>
                    <strong>{name}</strong>
                    <small>{descriptions[slug]}</small>
                    {previewServices.has(slug) && <span className={styles.serviceStatus}>Справочный раздел</span>}
                  </span>
                  <ArrowUpRight size={18} aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </section>

        <section id="prices" className={styles.decision}>
          <div className={`${styles.shell} ${styles.section} ${styles.decisionGrid}`}>
            <div>
              <h2>Распространённые неисправности</h2>
              <div className={styles.groupList}>{homepageFaults.map(([category, href, faults], index) => (
                <details key={category} open={index === 0}><summary>{category}</summary><ul className={styles.dataList}>
                  {faults.map((fault, i) => <li key={i}><Link href={href}>{fault}<ArrowUpRight size={16} aria-hidden="true" /></Link></li>)}
                </ul><Link className={styles.groupLink} href={href}>Диагностика категории <ArrowUpRight size={15} aria-hidden="true" /></Link></details>
              ))}</div>
            </div>
            <div>
              <h2>Примеры стоимости работ</h2>
              <p>Ориентиры из действующих прайсов в BYN. Итог и стоимость деталей согласуются отдельно.</p>
              <div className={styles.groupList}>{homepagePrices.map(([category, href, prices], index) => (
                <details key={category} open={index === 0}><summary>{category}</summary><ul className={styles.dataList}>
                  {prices.map(({ name, price }) => <li className={styles.priceRow} key={name}><span>{name}</span><strong>от {price} BYN</strong></li>)}
                </ul><Link className={styles.groupLink} href={href}>Полный прайс <ArrowUpRight size={15} aria-hidden="true" /></Link></details>
              ))}</div>
            </div>
          </div>
        </section>

        <section id="how" className={`${styles.shell} ${styles.section} ${styles.process}`}>
          <header><h2>От обращения<br />до решения</h2><a href={telephone}><Phone size={17} aria-hidden="true" /> Связаться с мастером</a></header>
          <ol>{steps.map(([title, copy], index) => <li key={title}><span aria-hidden="true">0{index + 1}</span><div><h3>{title}</h3><p>{copy}</p></div></li>)}</ol>
        </section>

        <section id="brands" className={styles.brandSection} aria-labelledby="brands-title">
          <div className={`${styles.shell} ${styles.section}`}>
            <header className={styles.sectionHeading}><h2 id="brands-title">Популярные марки</h2><p>Поддержку конкретной модели уточняйте в нужной категории техники.</p></header>
            <HomeBrands brands={homepageBrands} categories={homepageBrandCategories} />
          </div>
        </section>

        <section id="cities" className={`${styles.shell} ${styles.section} ${styles.cities}`}>
          <header className={styles.sectionHeading}><h2>Выберите город</h2><p>Сейчас выездной сервис представлен в Гродно. Остальные города — в планах развития.</p></header>
          <ul>{cities.map(city => <li key={city.slug}>
            {city.slug === "grodno"
              ? <a href="#services"><MapPin size={19} aria-hidden="true" />{city.name}<ArrowRight size={17} aria-hidden="true" /></a>
              : <span>{city.name} <small>Планируется</small></span>}
          </li>)}</ul>
        </section>

        <section id="resources" className={styles.resources}>
          <div className={`${styles.shell} ${styles.section}`}>
            <header className={styles.sectionHeading}><h2>Разберитесь в неисправности</h2></header>
            <div className={styles.resourceGrid}>{resources.map(([Icon, title, copy, links]) => <article key={title}>
              <Icon size={23} aria-hidden="true" /><h3>{title}</h3><p>{copy}</p>
              <div>{links.map(([href, label]) => <Link key={href} href={href} prefetch={false}>{label}<ArrowUpRight size={16} aria-hidden="true" /></Link>)}</div>
            </article>)}</div>
          </div>
        </section>

        <section id="models" className={`${styles.shell} ${styles.section} ${styles.modelSearch}`}>
          <header className={styles.sectionHeading}><h2>Поиск модели</h2><p>Введите обозначение с шильдика прибора. Результаты ведут в существующую библиотеку моделей и инструкций.</p></header>
          <ManualDirectory compact />
        </section>

        <section id="conditions" className={styles.conditions}>
          <div className={`${styles.shell} ${styles.section} ${styles.decisionGrid}`}>
            <div><h2>Гарантийные условия</h2><p>Условия зависят от техники и выполненных работ. Уточните их при согласовании ремонта. Для кофемашин условия описаны на странице услуги.</p><Link className={styles.guaranteeLink} href="/grodno/remont-kofemashin/#warranty">Условия для кофемашин <ArrowUpRight size={17} aria-hidden="true" /></Link></div>
            <div><h2>Частые вопросы</h2><div className={styles.faq}>{faq.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div></div>
          </div>
        </section>

        <section id="contact" className={styles.contact} aria-labelledby="contact-title">
          <div className={styles.shell}>
            <div><h2 id="contact-title">Свяжитесь с мастером</h2><p>Гродно. Уточните возможность выезда, условия диагностики и время обращения по телефону.</p><a href={telephone}><Phone size={20} aria-hidden="true" />{phoneDisplay}</a></div>
            <CallPreparation categories={homepageBrandCategories.filter(category => publishedServiceSlugs.some(slug => slug === category.id))} telephone={telephone} />
          </div>
        </section>
      </main>

      <footer className={styles.footer}><div className={styles.shell}>
        <div><Link href="/" aria-label="Codera — главная"><Image src="/brand/codera-horizontal-dark.svg" width={265} height={76} alt="" unoptimized /></Link><p>Выездной ремонт бытовой техники в Гродно.</p></div>
        <nav aria-label="Навигация в подвале">
          <a href="#services">Услуги</a><a href={servicePath("uslugi-santehnika")}>Сантехник</a><a href={servicePath("uslugi-elektrika")}>Электрик</a><a href="#prices">Цены</a><a href="#cities">Города</a>
          <a href="#resources">Справочники</a><Link href="/instrukcii/" prefetch={false}>Инструкции</Link><Link href="/poleznoe/" prefetch={false}>Журнал</Link>
          <a href="#models">Поиск модели</a><a href="#conditions">Гарантия и вопросы</a>
        </nav>
        <a className={styles.footerPhone} href={telephone}>{phoneDisplay}</a>
      </div></footer>
    </div>
  );
}
