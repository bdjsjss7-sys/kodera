import { CoderaWordmark } from "@/components/CoderaWordmark";
import Link from "next/link";
import { ArrowRight, Check, ChevronRight, ClipboardCheck, Home, MapPin, Phone, Fan, ShieldCheck, Wrench } from "lucide-react";
import { phone, phoneDisplay } from "@/lib/catalog";
import "../app/range-hood-hero.css";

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

export function RangeHoodHeader() {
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

export function RangeHoodHero() {
  return (
    <section className="hero">
      <div className="container">
        <div className="crumbs">
          <Link href="/">Главная</Link><ChevronRight size={13} aria-hidden /><span>Гродно</span><ChevronRight size={13} aria-hidden /><span>Ремонт вытяжек</span>
        </div>
        <div className="hero-grid">
          <div className="hero-copy">
            <span className="eyebrow coffee-label"><Fan size={16} aria-hidden />Выездной ремонт вытяжек</span>
            <h1>Ремонт<br />вытяжек <em>в Гродно</em></h1>
            <p className="hero-lead">Вытяжка слабо тянет, шумит или перестала включаться? Опишите симптом и назовите модель. Уточним возможность выезда и объясним, как проходит диагностика.</p>
            <div className="hero-benefits">
              <span><Home size={20} aria-hidden />Выезд по Гродно</span>
              <span><ShieldCheck size={20} aria-hidden />Согласование работ</span>
            </div>
            <div className="hero-actions">
              <a className="btn primary" href={phoneLink}><Phone size={18} aria-hidden />Связаться с мастером<ArrowRight size={17} aria-hidden /></a>
              <a className="btn outline" href="#problems">Выбрать неисправность</a>
            </div>
            <div className="hero-note hero-microtrust"><Check size={15} aria-hidden />При запахе гари прекратите пользоваться вытяжкой</div>
          </div>
          <div className="range-hood-hero-mobile-visual" aria-hidden="true" />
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
  aeg: "/range-hoods/logos/aeg.webp",
  beko: "/range-hoods/logos/beko.svg",
  bosch: "/range-hoods/logos/bosch.svg",
  candy: "/range-hoods/logos/candy.svg",
  elba: "/range-hoods/logos/elba.svg",
  elica: "/range-hoods/logos/elica.svg",
  electrolux: "/range-hoods/logos/electrolux.webp",
  faber: "/range-hoods/logos/faber.webp",
  gorenje: "/range-hoods/logos/gorenje.webp",
  haier: "/range-hoods/logos/haier.svg",
  hisense: "/range-hoods/logos/hisense.webp",
  midea: "/range-hoods/logos/midea.webp",
  miele: "/range-hoods/logos/miele.svg",
  samsung: "/range-hoods/logos/samsung.svg",
  siemens: "/range-hoods/logos/siemens.svg",
  whirlpool: "/range-hoods/logos/whirlpool.svg",
};

type RangeHoodBrand = { name: string; href?: string; logo?: string };

export function RangeHoodBrands({ brands }: { brands: readonly RangeHoodBrand[] }) {
  return (
    <section className="brand-strip" id="brands">
      <div className="container brands-inner">
        <div className="brand-heading">
          <div className="brand-eyebrow">Популярные производители</div>
          <h2>Кухонные вытяжки разных марок</h2>
          <p>Производители в справочнике. Возможность ремонта конкретной модели уточним при обращении.</p>
        </div>
        <div className="brand-list" role="list" aria-label="Производители вытяжек">
          {brands.map(({ name, href, logo }) => {
            const image = logo ?? localLogos[name.toLowerCase()];
            const badge = image
              // eslint-disable-next-line @next/next/no-img-element
              ? <img className="brand-logo-image" src={image} alt={name} width={95} height={23} />
              : <small className="range-hood-brand-label">{name}</small>;

            return (
              <div className="brand-logo-card" role="listitem" key={name}>
                {href ? <Link className="brand-service-link" href={href} prefetch={false} aria-label={`Кухонные вытяжки ${name} в справочнике`}>{badge}</Link> : badge}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
