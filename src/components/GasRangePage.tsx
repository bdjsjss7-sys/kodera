import type { CSSProperties } from "react";
import Link from "next/link";
import {
  AlertTriangle, ArrowRight, BookOpen, Check, ChevronRight, CircleDollarSign, ClipboardList, Flame, MapPin, Phone, ShieldCheck, Zap,
} from "lucide-react";
import { phone, phoneDisplay } from "@/lib/catalog";
import {
  gasBrands, gasBrandPath, gasEmergencyGuidance, gasGuidePath, gasManualPath, gasRangePath,
} from "@/lib/gas-range";
import { gasPageSchema } from "@/lib/gas-range-seo";
import { GasRangeCatalog } from "@/components/GasRangeCatalog";
import { GasFaultSearch, GasRangeEstimate } from "@/components/GasRangeTools";
import { GasCare, GasConditions, GasManuals, GasRelated, GasService, GasSymptoms, GasTypes } from "@/components/GasRangeEditorial";
import { gasBrandAssets } from "@/lib/gas-brand-assets";
import { gasRangeModels } from "@/lib/gas-range-catalog";

const navigation = [
  ["#brands", "Производители"],
  ["#diagnostics", "Диагностика"],
  ["#models", "Модели"],
  ["#prices", "Стоимость"],
  ["#contact", "Контакты"],
] as const;

const heroPhoto = {
  "--codera-hero-photo": 'url("/gas-range/hero-v2.webp")',
  "--codera-hero-photo-size": "auto 83%",
  "--codera-hero-photo-position": "33% center",
  "--codera-hero-photo-mobile": 'url("/gas-range/hero-v2-small.webp")',
} as CSSProperties;

const benefits = [
  [ShieldCheck, "Согласование работ", "До начала обслуживания"],
  [Zap, "Электрическая духовка", "Условия зависят от модели"],
  [ClipboardList, "Подбор по индексу", "Модель, инструкции и детали"],
  [CircleDollarSign, "Расчёт в BYN", "По согласованным суммам"],
] as const;

const questions = [
  ["Куда звонить, если пахнет газом?", "Покиньте опасную зону. Не пользуйтесь огнём и электрическими выключателями. Позвоните 104 или 112 из безопасного места."],
  ["Кто обслуживает газовую часть плиты?", "Газовые соединения, горелки и устройства безопасности обслуживает уполномоченная организация. Если есть неисправность газовой части, прекратите пользоваться плитой до проверки."],
  ["Можно ли обслужить электрическую духовку комбинированной плиты?", "Возможность обслуживания электрической части зависит от модели, доступа к компонентам и условий безопасности. Не отсоединяйте газовые соединения самостоятельно."],
  ["Как узнать точную модель?", "Сверьте полное обозначение с паспортом, гарантийным талоном или доступной заводской табличкой. Не перемещайте подключённую плиту для поиска этикетки."],
  ["Подойдёт ли руководство от похожей модели?", "Сверьте весь индекс, включая буквы и суффиксы. Одинаковая серия не гарантирует одинаковый тип духовки, режимы или комплектующие."],
  ["Нужно ли заранее покупать запчасти?", "Сначала уточните причину неисправности и точный индекс прибора. Внешне похожие переключатели, уплотнения и стёкла могут отличаться по размерам и креплению."],
  ["Почему стоимость уточняется при обращении?", "Смета зависит от подтверждённой неисправности, перечня допустимых работ и запчастей. Калькулятор складывает только введённые вами суммы, согласованные заранее."],
] as const;

function SectionLinks() {
  return navigation.map(([href, label]) => <a key={href} href={href}>{label}</a>);
}

export function GasRangePage({ brand }: { brand?: string }) {
  const models = brand ? gasRangeModels.filter(model => model.brand === brand) : gasRangeModels;
  const manuals = new Set(models.flatMap(model => model.manual ? [model.manual.url] : [])).size;
  const title = brand ? `Ремонт газовых плит ${brand}` : "Ремонт газовых плит";
  const pagePath = brand ? gasBrandPath(brand) : gasRangePath;
  const breadcrumbs = [
    { name: "Главная", path: "/" },
    { name: "Газовые плиты", path: gasRangePath },
    ...(brand ? [{ name: brand, path: pagePath }] : []),
  ];
  const schema = gasPageSchema(`${title} в Гродно`, pagePath, breadcrumbs.map(({ name, path }) => [name, path]));

  return (
    <div className="coffee-page gas-range-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <header className="topbar">
        <div className="container top-inner">
          <Link className="logo" href="/"><span className="logo-mark" aria-hidden="true">C</span>Codera</Link>
          <span className="top-sub">Выездной сервис<br />бытовой техники</span>
          <nav aria-label="Основное меню"><SectionLinks /></nav>
          <details className="codera-mobile-menu">
            <summary aria-label="Открыть меню">☰</summary>
            <div><SectionLinks /></div>
          </details>
          <span className="location"><MapPin size={16} aria-hidden="true" />Гродно</span>
          <a className="top-phone" href={`tel:${phone}`}><Phone size={17} aria-hidden="true" />{phoneDisplay}</a>
          <a className="btn primary top-cta" href={`tel:${phone}`}>Позвонить</a>
        </div>
      </header>

      <main>
        <section className="hero gas-hero" style={heroPhoto}>
          <div className="container">
            <nav className="crumbs" aria-label="Хлебные крошки">
              <Link href="/">Главная</Link><ChevronRight size={13} aria-hidden="true" />
              <span>Гродно</span><ChevronRight size={13} aria-hidden="true" />
              {brand ? <><Link href={gasRangePath}>Газовые плиты</Link><ChevronRight size={13} aria-hidden="true" /><span aria-current="page">{brand}</span></>
                : <span aria-current="page">Ремонт газовых плит</span>}
            </nav>
            <div className="hero-grid">
              <div className="hero-copy">
                <span className="eyebrow coffee-label"><Flame size={16} aria-hidden="true" /> Газовые и комбинированные плиты</span>
                <h1>{title} <em>в Гродно</em></h1>
                <p className="hero-lead">Уточним, можно ли обслужить электрическую духовку комбинированной плиты. По неисправностям газовой части обращайтесь в уполномоченную организацию.</p>
                <div className="hero-actions">
                  <a className="btn primary" href={`tel:${phone}`}><Phone size={18} aria-hidden="true" /> Уточнить условия <ArrowRight size={17} aria-hidden="true" /></a>
                  <a className="btn outline" href="#diagnostics">Выбрать неисправность</a>
                </div>
                <a className="hero-note hero-microtrust gas-emergency-link" href="#gas-emergency"><AlertTriangle size={16} aria-hidden="true" /> Что делать при запахе газа</a>
              </div>
              <aside className="hero-contact" aria-label="Связаться с сервисом">
                <div className="form-label"><span className="accent-icon"><Phone size={19} aria-hidden="true" /></span>
                  <div><h2>Нужен мастер?</h2><p>Обсудим электрическую часть плиты</p></div>
                </div>
                <a className="contact-number" href={`tel:${phone}`}><Phone size={18} aria-hidden="true" />{phoneDisplay}</a>
                <div className="hero-contact-separator" />
                <div className="hero-contact-steps">
                  <div><Check size={16} aria-hidden="true" /> Уточним модель и симптомы</div>
                  <div><Check size={16} aria-hidden="true" /> Обсудим допустимые работы</div>
                </div>
                <a className="btn primary full" href={`tel:${phone}`}><Phone size={17} aria-hidden="true" /> Позвонить <ArrowRight size={16} aria-hidden="true" /></a>
                <small><ShieldCheck size={14} aria-hidden="true" /> Газовую часть обслуживает уполномоченная организация</small>
              </aside>
            </div>
            <div className="hero-proofbar">
              {benefits.map(([Icon, name, detail]) => <div key={name}><span className="proof-icon"><Icon size={23} aria-hidden="true" /></span><span><strong>{name}</strong><small>{detail}</small></span></div>)}
            </div>
          </div>
        </section>

        <section className="brand-strip" id="brands">
          <div className="container brands-inner">
            <div className="brand-heading">
              <div className="brand-eyebrow">Популярные производители</div>
              <h2>Газовые плиты разных марок</h2>
              <p>{brand ? `Посмотрите модели ${brand} и проверьте наличие инструкции по точному индексу.` : "Выберите марку для поиска модели и документации. Условия обслуживания зависят от устройства плиты."}</p>
            </div>
            <div className="brand-list" role="list" aria-label="Производители газовых плит">
              {gasBrands.map(name => <div className="brand-logo-card" role="listitem" key={name}>
                <Link className="brand-service-link" href={gasBrandPath(name)} aria-label={name} aria-current={brand === name ? "page" : undefined}>
                  {gasBrandAssets[name] ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img className="brand-logo-image" src={gasBrandAssets[name]} alt={name} width={95} height={23} decoding="async" />
                  ) : <small className="gas-brand-label">{name}</small>}
                </Link>
              </div>)}
            </div>
          </div>
        </section>

        <div className="container gas-wrap">
          <aside className="gas-emergency" id="gas-emergency" aria-label="Что делать при запахе газа">
            <AlertTriangle size={25} aria-hidden="true" />
            <div><h2>Пахнет газом?</h2><p>{gasEmergencyGuidance}</p><p><a href="tel:104">Аварийная газовая служба 104</a></p></div>
          </aside>

        </div>

        <GasSymptoms />

        <div className="container gas-wrap">
          <GasFaultSearch />
          <GasTypes />
          <GasConditions />
          <GasRangeEstimate />
          <GasRangeCatalog brand={brand} />
          <GasManuals modelCount={models.length} manualCount={manuals} brand={brand} />
          <GasService />
          <GasCare />

          <section className="gas-section gas-faq" id="faq">
            <h2>Частые вопросы</h2>
            {questions.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}
          </section>
          <GasRelated />
        </div>

        <section className="container section final-section" id="contact">
          <div className="final-banner" style={{ "--codera-contact-photo": "none" } as CSSProperties}>
            <div className="final-art"><Flame size={74} aria-hidden="true" /></div>
            <div><h2>Уточнить условия обслуживания</h2><p>Позвоните, чтобы уточнить допустимые работы по электрической части. Назовите полный индекс, тип духовки и симптом. При запахе газа звоните 104 или 112 из безопасного места.</p></div>
            <div className="codera-contact-actions"><a className="btn primary" href={`tel:${phone}`}><Phone size={18} aria-hidden="true" /> {phoneDisplay}</a><a href={`sms:${phone}`} className="btn outline">Написать SMS</a></div>
          </div>
        </section>
      </main>

      <footer className="gas-footer">
        <div className="container gas-wrap gas-footer-inner">
          <Link href="/" className="logo">Codera</Link>
          <Link href={gasGuidePath}><ClipboardList size={17} /> Справочник</Link>
          <Link href={gasManualPath}><BookOpen size={17} /> Инструкции</Link>
          <Link href="/">Все услуги</Link>
        </div>
      </footer>
    </div>
  );
}
