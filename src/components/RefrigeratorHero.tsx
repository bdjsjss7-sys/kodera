import { CoderaWordmark } from "@/components/CoderaWordmark";
import { ApplianceServiceHero } from "@/components/ApplianceServiceHero";
import Link from "next/link";
import { MapPin, Phone } from "lucide-react";
import { phone, phoneDisplay } from "@/lib/catalog";
import "../app/refrigerator-hero.css";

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

export function RefrigeratorHeader() {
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

export function RefrigeratorHero() {
  return <ApplianceServiceHero
    noun="холодильников"
    description="Холодильник плохо охлаждает, шумит или под ним скапливается вода? Уточним модель и симптомы, согласуем возможность выезда и объясним порядок ремонта."
    note="Подготовьте точный индекс модели, если он доступен."
    image="/refrigerators/hero.webp"
    mobileImage="/refrigerators/hero-mobile.webp"
  />;
}

const localLogos: Readonly<Record<string, string>> = {
  aeg: "/refrigerators/logos/aeg.webp",
  beko: "/refrigerators/logos/beko.svg",
  bosch: "/refrigerators/logos/bosch.svg",
  candy: "/refrigerators/logos/candy.svg",
  electrolux: "/refrigerators/logos/electrolux.webp",
  frigidaire: "/refrigerators/logos/frigidaire.webp",
  haier: "/refrigerators/logos/haier.svg",
  hisense: "/refrigerators/logos/hisense.webp",
  lg: "/refrigerators/logos/lg.svg",
  liebherr: "/refrigerators/logos/liebherr.webp",
  midea: "/refrigerators/logos/midea.webp",
  miele: "/refrigerators/logos/miele.svg",
  samsung: "/refrigerators/logos/samsung.svg",
  siemens: "/refrigerators/logos/siemens.svg",
  whirlpool: "/refrigerators/logos/whirlpool.svg",
};

type RefrigeratorBrand = { name: string; href?: string; logo?: string };

export function RefrigeratorBrands({ brands }: { brands: readonly RefrigeratorBrand[] }) {
  return (
    <section className="brand-strip" id="brands">
      <div className="container brands-inner">
        <div className="brand-heading">
          <div className="brand-eyebrow">Популярные производители</div>
          <h2>Холодильники разных марок</h2>
          <p>Производители в справочнике. Возможность ремонта конкретной модели уточним при обращении.</p>
        </div>
        <div className="brand-list" role="list" aria-label="Производители холодильников">
          {brands.map(({ name, href, logo }) => {
            const image = logo ?? localLogos[name.toLowerCase()];
            const badge = image
              // eslint-disable-next-line @next/next/no-img-element
              ? <img className="brand-logo-image" src={image} alt={name} width={95} height={23} />
              : <small className="refrigerator-brand-label">{name}</small>;

            return (
              <div className="brand-logo-card" role="listitem" key={name}>
                {href ? <Link className="brand-service-link" href={href} prefetch={false} aria-label={`Холодильники ${name} в справочнике`}>{badge}</Link> : badge}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
