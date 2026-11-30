import Link from "next/link";
import { GasFaultSearch } from "@/components/GasRangeTools";
import { gasEmergencyGuidance, gasGuidePath, gasManualPath, gasRangePath } from "@/lib/gas-range";
import { gasPageSchema, gasRangeMetadata } from "@/lib/gas-range-seo";
import "../../gas-range.css";

const title = "Неисправности газовых и комбинированных плит";
export const metadata = gasRangeMetadata(
  title,
  "Справочник симптомов: розжиг, горелки, газ-контроль, дверца и электрическая духовка. Поиск по признакам и безопасный порядок действий.",
  gasGuidePath,
);

export default function Page() {
  return (
    <main className="oven-page hob-page gas-range-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(gasPageSchema(title, gasGuidePath, [
        ["Главная", "/"], ["Газовые и комбинированные плиты", gasRangePath], [title, gasGuidePath],
      ])).replace(/</g, "\\u003c") }} />
      <header className="hob-hero">
        <div className="oven-wrap">
          <nav className="crumbs" aria-label="Хлебные крошки">
            <Link href="/">Главная</Link><span aria-hidden="true">/</span>
            <Link href={gasRangePath}>Газовые плиты</Link>
          </nav>
          <span className="oven-kicker">Диагностика по симптомам</span>
          <h1>{title}</h1>
          <p>Выберите наблюдаемый признак и узнайте, что безопасно сделать до обращения к специалисту.</p>
        </div>
      </header>
      <div className="oven-wrap">
        <section className="oven-section">
          <h2>При запахе газа</h2>
          <p>{gasEmergencyGuidance}</p>
          <a className="btn primary" href="tel:104">Аварийная газовая служба 104</a>
        </section>
        <GasFaultSearch guide />
        <section className="oven-section">
          <h2>Модели и обслуживание</h2>
          <p><Link href={gasManualPath}>Инструкции для газовых и комбинированных плит →</Link></p>
          <p><Link href={gasRangePath}>Условия обслуживания в Гродно →</Link></p>
        </section>
      </div>
    </main>
  );
}
