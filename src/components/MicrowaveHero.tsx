import { CoderaWordmark } from "@/components/CoderaWordmark";
import { ApplianceServiceHero } from "@/components/ApplianceServiceHero";
import Link from "next/link";
import { MapPin, Phone } from "lucide-react";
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

export function MicrowaveHero() {
  return <ApplianceServiceHero
    noun="микроволновок"
    description="Микроволновая печь не греет, не запускается или искрит? Опишите симптом и назовите модель. Уточним возможность выезда и объясним, как проходит диагностика."
    note="При искрении прекратите пользоваться печью."
    image="/microwaves/hero.webp"
    mobileImage="/microwaves/hero-mobile.webp"
  />;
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
