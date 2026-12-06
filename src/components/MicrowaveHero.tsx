import { CoderaWordmark } from "@/components/CoderaWordmark";
import Link from "next/link";
import { ArrowRight, Check, ChevronRight, ClipboardCheck, Home, MapPin, Phone, Microwave, ShieldCheck, Wrench } from "lucide-react";
import { phone, phoneDisplay } from "@/lib/catalog";
import "../app/microwave-hero.css";

const anchorLinks = [
  ["#problems", "Неисправности"],
  ["#brands", "Производители"],
  ["#diagnostics", "Диагностика"],
  ["#prices", "Стоимость"],
  ["#models", "Модели"],
  ["#manuals", "Инструкции"],
  ["#contact", "Контакты"],
] as const;

const phoneLink = `tel:${phone}`;

export function MicrowaveHeader() {
  return (
    <header className="topbar">
      <div className="container top-inner">
        <Link className="logo" href="/"><CoderaWordmark /></Link>
        <span className="top-sub">Выездной сервис<br />бытовой техники</span>
        <nav aria-label="Основное меню">
          {anchorLinks.map(([href, label]) => <a href={href} key={href}>{label}</a>)}
        </nav>
        <details className="codera-mobile-menu">
          <summary aria-label="Открыть меню">☰</summary>
          <div>{anchorLinks.map(([href, label]) => <a href={href} key={href}>{label}</a>)}</div>
        </details>
        <span className="location"><MapPin size={16} aria-hidden />Гродно</span>
        <a className="top-phone" href={phoneLink}><Phone size={17} aria-hidden />{phoneDisplay}</a>
        <a className="btn primary top-cta" href={phoneLink}>Позвонить</a>
      </div>
    </header>
  );
}

const proof = [
  { icon: ShieldCheck, label: "Согласование стоимости", detail: "До начала работ" },
  { icon: Home, label: "Выезд по Гродно", detail: "Возможность уточним по телефону" },
  { icon: Wrench, label: "Диагностика по симптомам", detail: "Уточним модель и тип техники" },
  { icon: ClipboardCheck, label: "Порядок обслуживания", detail: "Объясним следующие шаги" },
];

export function MicrowaveHero() {
  return (
    <section className="hero">
      <div className="container">
        <div className="crumbs">
          <Link href="/">Главная</Link><ChevronRight size={13} aria-hidden /><span>Гродно</span><ChevronRight size={13} aria-hidden /><span>Ремонт микроволновок</span>
        </div>
        <div className="hero-grid">
          <div className="hero-copy">
            <span className="eyebrow coffee-label"><Microwave size={16} aria-hidden />Выездной ремонт микроволновок</span>
            <h1>Ремонт<br />микроволновок <em>в Гродно</em></h1>
            <p className="hero-lead">Микроволновая печь не греет, не запускается или искрит? Опишите симптом и назовите модель. Уточним возможность выезда и объясним, как проходит диагностика.</p>
            <div className="hero-benefits">
              <span><Home size={20} aria-hidden />Выезд по Гродно</span>
              <span><ShieldCheck size={20} aria-hidden />Согласование работ</span>
            </div>
            <div className="hero-actions">
              <a className="btn primary" href={phoneLink}><Phone size={18} aria-hidden />Связаться с мастером<ArrowRight size={17} aria-hidden /></a>
              <a className="btn outline" href="#problems">Выбрать неисправность</a>
            </div>
            <div className="hero-note hero-microtrust"><Check size={15} aria-hidden />При искрении прекратите пользоваться печью</div>
          </div>
          <div className="microwave-hero-mobile-visual" aria-hidden="true" />
          <aside className="hero-contact" aria-label="Связаться с сервисом">
            <div className="form-label"><span className="accent-icon"><Phone size={19} aria-hidden /></span><div><h2>Нужен мастер?</h2><p>Опишите проблему по телефону</p></div></div>
            <a className="contact-number" href={phoneLink}><Phone size={18} aria-hidden />{phoneDisplay}</a>
            <div className="hero-contact-separator" />
            <div className="hero-contact-steps">
              <div><Check size={16} aria-hidden />Уточним модель и неисправность</div>
              <div><Check size={16} aria-hidden />Согласуем возможность выезда</div>
              <div><Check size={16} aria-hidden />Объясним условия ремонта</div>
            </div>
            <a className="btn primary full" href={phoneLink}><Phone size={17} aria-hidden />Позвонить<ArrowRight size={16} aria-hidden /></a>
            <small><ShieldCheck size={14} aria-hidden />Стоимость согласуется до начала работ</small>
          </aside>
        </div>
        <div className="hero-proofbar">
          {proof.map(({ icon: Icon, label, detail }) => (
            <div key={label}><span className="proof-icon"><Icon size={23} aria-hidden /></span><span><strong>{label}</strong><small>{detail}</small></span></div>
          ))}
        </div>
      </div>
    </section>
  );
}

const localLogos: Readonly<Partial<Record<string, string>>> = {
  aeg: "/microwaves/logos/aeg.webp",
  beko: "/microwaves/logos/beko.svg",
  bosch: "/microwaves/logos/bosch.svg",
  candy: "/microwaves/logos/candy.svg",
  electrolux: "/microwaves/logos/electrolux.webp",
  gaggenau: "/microwaves/logos/gaggenau.svg",
  gorenje: "/microwaves/logos/gorenje.webp",
  haier: "/microwaves/logos/haier.svg",
  hisense: "/microwaves/logos/hisense.webp",
  kenmore: "/microwaves/logos/kenmore.webp",
  lg: "/microwaves/logos/lg.svg",
  midea: "/microwaves/logos/midea.webp",
  miele: "/microwaves/logos/miele.svg",
  panasonic: "/microwaves/logos/panasonic.svg",
  samsung: "/microwaves/logos/samsung.svg",
  whirlpool: "/microwaves/logos/whirlpool.svg",
};

type MicrowaveBrand = { name: string; href?: string; logo?: string };

export function MicrowaveBrands({ brands }: { brands: readonly MicrowaveBrand[] }) {
  return (
    <section className="brand-strip" id="brands">
      <div className="container brands-inner">
        <div className="brand-heading">
          <div className="brand-eyebrow">Популярные производители</div>
          <h2>Микроволновые печи разных марок</h2>
          <p>Производители в справочнике. Возможность ремонта конкретной модели уточним при обращении.</p>
        </div>
        <div className="brand-list" role="list" aria-label="Производители микроволновок">
          {brands.map(({ name, href, logo }) => {
            const image = logo ?? localLogos[name.toLowerCase()];
            const badge = image
              // eslint-disable-next-line @next/next/no-img-element
              ? <img className="brand-logo-image" src={image} alt={name} width={95} height={23} />
              : <small className="microwave-brand-label">{name}</small>;

            return (
              <div className="brand-logo-card" role="listitem" key={name}>
                {href ? <Link className="brand-service-link" href={href} prefetch={false} aria-label={`Микроволновые печи ${name} в справочнике`}>{badge}</Link> : badge}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
