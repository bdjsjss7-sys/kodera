import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowDown, ChevronRight, ClipboardCheck, Home, MapPin, Phone, ShieldCheck, Wrench } from "lucide-react";
import { phone } from "@/lib/catalog";
import styles from "./appliance-service-hero.module.css";

const proof = [
  { icon: Home, title: "Выезд по Гродно", detail: "Возможность согласуем по адресу" },
  { icon: Wrench, title: "Диагностика по симптомам", detail: "Уточним модель и тип техники" },
  { icon: ShieldCheck, title: "Смета до ремонта", detail: "Стоимость работ согласуем заранее" },
  { icon: ClipboardCheck, title: "Порядок обслуживания", detail: "Объясним следующие шаги" },
];

type Props = {
  noun: string;
  description: string;
  note: string;
  image: string;
  mobileImage: string;
};

export function ApplianceServiceHero({ noun, description, note, image, mobileImage }: Props) {
  return (
    <section className={styles.hero} aria-labelledby="appliance-service-title" style={{ "--appliance-scene": `url("${image}")` } as CSSProperties}>
      <div className={`container ${styles.content}`}>
        <nav className={styles.crumbs} aria-label="Хлебные крошки">
          <Link href="/">Главная</Link>
          <ChevronRight size={14} aria-hidden />
          <span>Гродно</span>
          <ChevronRight size={14} aria-hidden />
          <span>Ремонт {noun}</span>
        </nav>
        <div className={styles.stage}>
          <div className={styles.copy}>
            <span className={styles.location}><MapPin size={16} aria-hidden />Выездной сервис в Гродно</span>
            <h1 id="appliance-service-title">Ремонт {noun} <em>в Гродно</em></h1>
            <p>{description}</p>
            <div className={styles.actions}>
              <a className="btn primary" href={`tel:${phone}`}><Phone size={18} aria-hidden />Связаться с мастером</a>
              <a className="btn outline" href="#problems">Выбрать неисправность<ArrowDown size={16} aria-hidden /></a>
            </div>
            <small>{note}</small>
          </div>
          <div className={styles.art} aria-hidden="true">
            <picture>
              <source media="(max-width: 720px)" srcSet={mobileImage} />
              {/* Local art-directed WebP sources retain distinct desktop and small-screen crops. */}
              <img src={image} alt="" width={1536} height={1024} fetchPriority="high" />
            </picture>
          </div>
        </div>
        <ul className={styles.proof}>
          {proof.map(({ icon: Icon, title, detail }) => (
            <li key={title}><Icon size={20} aria-hidden /><span><strong>{title}</strong><small>{detail}</small></span></li>
          ))}
        </ul>
      </div>
    </section>
  );
}
