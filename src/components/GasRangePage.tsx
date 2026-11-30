import Link from "next/link";
import {
  AlertTriangle, ArrowDown, ArrowRight, BookOpen, ClipboardList, Flame,
  Menu, Phone, Search, ShieldCheck, Zap,
} from "lucide-react";
import { phone, phoneDisplay } from "@/lib/catalog";
import {
  gasBrands, gasBrandPath, gasEmergencyGuidance, gasFaultPath, gasGuidePath, gasManualPath, gasRangePath,
} from "@/lib/gas-range";
import { gasPageSchema } from "@/lib/gas-range-seo";
import { GasRangeCatalog } from "@/components/GasRangeCatalog";
import { GasRangeTools } from "@/components/GasRangeTools";

const navigation = [
  ["#brands", "Производители"],
  ["#diagnostics", "Диагностика"],
  ["#prices", "Стоимость"],
  ["#models", "Модели и инструкции"],
] as const;

const brandAssets: Readonly<Record<string, string>> = {
  Bosch: "/brands/oven-bosch.svg",
  Siemens: "/brands/oven-siemens.svg",
  Electrolux: "/brands/oven-electrolux.svg",
  Smeg: "/brands/oven-smeg.svg",
  // Mark from the public product catalogue of a seller, pinned to its source revision.
  // https://github.com/lasthero24102001/GEFESTOFFICIALWEBSITE/blob/d883d435fa979cb2d5977cded6b611f8f04a93d0/index.html#L120
  GEFEST: "/gas-range/gefest.webp",
};

const symptoms = [
  ["ignition", "Не работает электроподжиг", "При включении нет искры или привычных щелчков."],
  ["flame", "Конфорка гаснет", "Пламя исчезает после отпускания ручки или во время работы."],
  ["oven", "Газовая духовка гаснет", "Духовка не зажигается или перестаёт работать."],
  ["electric", "Электрическая духовка не греет", "Нагрев не включается на комбинированной плите."],
] as const;

const questions = [
  ["Куда звонить, если пахнет газом?", "Покиньте опасную зону. Не пользуйтесь огнём и электрическими выключателями. Позвоните 104 или 112 из безопасного места."],
  ["Кто обслуживает газовую часть плиты?", "Газовые соединения, горелки и устройства безопасности обслуживает уполномоченная организация. Если есть неисправность газовой части, прекратите пользоваться плитой до проверки."],
  ["Можно ли обслужить электрическую духовку комбинированной плиты?", "Возможность обслуживания электрической части зависит от модели, доступа к компонентам и условий безопасности. Не отсоединяйте газовые соединения самостоятельно."],
  ["Как узнать точную модель?", "Сверьте полное обозначение с паспортом, гарантийным талоном или доступной заводской табличкой. Не перемещайте подключённую плиту для поиска этикетки."],
  ["Почему стоимость уточняется при обращении?", "Смета зависит от подтверждённой неисправности, перечня допустимых работ и запчастей. Калькулятор складывает только введённые вами суммы, согласованные заранее."],
] as const;

const steps = [
  ["Найдите модель", "Возьмите полное обозначение из паспорта или с доступной таблички, не перемещая плиту."],
  ["Опишите симптом", "Сообщите, когда возникает проблема, и уточните, газовая у вас духовка или электрическая."],
  ["Уточните, куда обратиться", "Газовую часть обслуживает уполномоченная организация. Возможность работ по электрической части уточняется отдельно."],
] as const;

function SectionLinks() {
  return navigation.map(([href, label]) => <a key={href} href={href}>{label}</a>);
}

export function GasRangePage({ brand }: { brand?: string }) {
  const title = brand ? `Ремонт газовых плит ${brand}` : "Ремонт газовых и комбинированных плит";
  const pagePath = brand ? gasBrandPath(brand) : gasRangePath;
  const breadcrumbs = [
    { name: "Главная", path: "/" },
    { name: "Газовые плиты", path: gasRangePath },
    ...(brand ? [{ name: brand, path: pagePath }] : []),
  ];
  const schema = gasPageSchema(`${title} в Гродно`, pagePath, breadcrumbs.map(({ name, path }) => [name, path]));

  return (
    <div className="gas-range-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <header className="gas-header">
        <div className="gas-wrap gas-header-inner">
          <Link className="logo" href="/"><span className="logo-mark" aria-hidden="true">C</span>Codera</Link>
          <nav className="gas-desktop-nav" aria-label="Разделы страницы"><SectionLinks /></nav>
          <a className="gas-header-phone" href={`tel:${phone}`} aria-label={`Позвонить в Codera: ${phoneDisplay}`}><Phone size={17} /> <span>{phoneDisplay}</span></a>
          <details className="codera-mobile-menu gas-mobile-nav">
            <summary aria-label="Меню раздела"><Menu size={23} /></summary>
            <nav aria-label="Разделы страницы"><SectionLinks /></nav>
          </details>
        </div>
      </header>

      <main>
        <section className="gas-hero">
          <div className="gas-wrap">
            <nav className="gas-crumbs" aria-label="Путь к странице">
              {breadcrumbs.map(({ name, path }, index) => (
                index === breadcrumbs.length - 1
                  ? <span key={path} aria-current="page">{name}</span>
                  : <Link key={path} href={path}>{name}</Link>
              ))}
            </nav>
            <div className="gas-hero-grid">
              <div className="gas-hero-copy">
                <h1>{title} <em>в Гродно</em></h1>
                <p>Подберите описание неисправности, найдите руководство к своей модели и уточните условия обслуживания электрической части плиты.</p>
                <div className="gas-actions">
                  <a className="btn primary" href="#diagnostics"><Search size={18} /> Найти неисправность <ArrowDown size={16} /></a>
                  <a className="btn outline" href="#models"><BookOpen size={18} /> Найти инструкцию</a>
                </div>
                <p className="gas-hero-safety"><ShieldCheck size={19} aria-hidden="true" /> Работы с газовой частью выполняет уполномоченная организация.</p>
                <a className="gas-emergency-link" href="#gas-emergency"><AlertTriangle size={18} aria-hidden="true" /> Что делать при запахе газа</a>
              </div>
              <figure className="gas-hero-photo">
                {/* Illustrative image generated for Codera, not a catalog product photograph. */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/gas-range/hero.webp" alt="Отдельно стоящая плита с газовыми конфорками и духовкой" width={1200} height={800} fetchPriority="high" />
                <figcaption>Иллюстрация отдельно стоящей плиты</figcaption>
              </figure>
            </div>
          </div>
        </section>

        <div className="gas-wrap">
          <aside className="gas-emergency" id="gas-emergency" aria-label="Что делать при запахе газа">
            <AlertTriangle size={25} aria-hidden="true" />
            <div><h2>Пахнет газом?</h2><p>{gasEmergencyGuidance}</p></div>
          </aside>

          <section className="gas-section" id="types">
            <h2>Уточните тип плиты</h2>
            <div className="gas-type-grid">
              <article className="gas-card">
                <Flame size={25} aria-hidden="true" />
                <h3>Газовая плита</h3>
                <p>Газовые конфорки и газовая духовка. Газовую часть проверяет уполномоченная организация.</p>
                <Link href={gasFaultPath("oven")}>Духовка гаснет <ArrowRight size={16} /></Link>
              </article>
              <article className="gas-card">
                <Zap size={25} aria-hidden="true" />
                <h3>Комбинированная плита</h3>
                <p>Газовые конфорки и электрическая духовка. Возможность обслуживания электрической части уточняется по модели.</p>
                <Link href={gasFaultPath("electric")}>Духовка не греет <ArrowRight size={16} /></Link>
              </article>
            </div>
            <p className="gas-related">У вас другая техника? <Link href="/grodno/remont-varochnyh-paneley/gazovye/">Встраиваемые газовые панели</Link> · <Link href="/grodno/remont-elektroplit/">Электроплиты</Link></p>
          </section>

          <section className="gas-section" id="brands">
            <h2>Производители плит</h2>
            <p>Марок в разделе: {gasBrands.length}. Модели и инструкции показаны только там, где удалось проверить источник.</p>
            <ul className="gas-brand-grid">
              {gasBrands.map(name => {
                const asset = brandAssets[name];
                return (
                  <li key={name}>
                    <Link href={gasBrandPath(name)} aria-current={brand === name ? "page" : undefined}>
                      {asset && <span className="gas-brand-mark">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={asset} alt="" width={100} height={34} decoding="async" />
                      </span>}
                      <span className={asset ? "gas-brand-name" : "gas-brand-fallback"}>{name}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>

          <GasRangeTools />
        </div>

        <section className="gas-editorial">
          <div className="gas-wrap">
            <h2>Распространённые неисправности</h2>
            <div className="gas-editorial-grid">
              {symptoms.map(([id, name, description]) => (
                <Link key={id} href={gasFaultPath(id)} className="gas-editorial-card">
                  <h3>{name}</h3>
                  <p>{description}</p>
                  <span>Описание и дальнейшие действия <ArrowRight size={16} /></span>
                </Link>
              ))}
            </div>
            <Link className="gas-guide-link" href={gasGuidePath}>Открыть справочник неисправностей <ArrowRight size={18} /></Link>
          </div>
        </section>

        <div className="gas-wrap">
          <GasRangeCatalog brand={brand} />

          <section className="gas-section">
            <h2>Что подготовить перед обращением</h2>
            <ol className="gas-steps">
              {steps.map(([name, description]) => <li key={name}><h3>{name}</h3><p>{description}</p></li>)}
            </ol>
          </section>

          <section className="gas-section gas-faq">
            <h2>Частые вопросы</h2>
            {questions.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}
          </section>
        </div>

        <section className="gas-contact" id="contact">
          <div className="gas-wrap gas-contact-inner">
            <div><h2>Уточнить условия обслуживания</h2><p>Сообщите модель и характер неисправности. При запахе газа звоните 104 или 112 из безопасного места.</p></div>
            <a className="btn primary" href={`tel:${phone}`}><Phone size={18} /> {phoneDisplay}</a>
          </div>
        </section>
      </main>

      <footer className="gas-footer">
        <div className="gas-wrap gas-footer-inner">
          <Link href="/" className="logo">Codera</Link>
          <Link href={gasGuidePath}><ClipboardList size={17} /> Справочник</Link>
          <Link href={gasManualPath}><BookOpen size={17} /> Инструкции</Link>
          <Link href="/">Все услуги</Link>
        </div>
      </footer>
    </div>
  );
}
