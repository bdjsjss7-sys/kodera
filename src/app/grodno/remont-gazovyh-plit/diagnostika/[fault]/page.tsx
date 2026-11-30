import Link from "next/link";
import { notFound } from "next/navigation";
import { AlertTriangle, ArrowUpRight } from "lucide-react";
import {
  gasEmergencyGuidance, gasFaultArea, gasFaultPath, gasFaults, gasGuidePath,
  gasManualPath, gasRangePath, gasWorkBoundary,
} from "@/lib/gas-range";
import { gasPageSchema, gasRangeMetadata } from "@/lib/gas-range-seo";

type Props = { params: Promise<{ fault: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return gasFaults.map(([fault]) => ({ fault }));
}

async function resolveFault(params: Props["params"]) {
  const { fault } = await params;
  return gasFaults.find(([id]) => id === fault);
}

export async function generateMetadata({ params }: Props) {
  const fault = await resolveFault(params);
  return fault ? gasRangeMetadata(
    `${fault[1]} — газовые и комбинированные плиты`,
    fault[2] + " Что безопасно сделать и куда обратиться.",
    gasFaultPath(fault[0]),
  ) : {};
}

export default async function Page({ params }: Props) {
  const fault = await resolveFault(params);
  if (!fault) notFound();
  const [id, title, description, action] = fault;
  const emergency = id === "smell";
  const area = gasFaultArea(id);
  const path = gasFaultPath(id);
  const related = gasFaults.filter(([other]) => other !== id && other !== "smell"
    && gasFaultArea(other) === area).slice(0, 3);

  return (
    <main className="oven-page hob-page gas-range-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(gasPageSchema(title, path, [
        ["Главная", "/"], ["Газовые и комбинированные плиты", gasRangePath],
        ["Справочник симптомов", gasGuidePath], [title, path],
      ])).replace(/</g, "\\u003c") }} />
      <section className="hob-hero">
        <div className="oven-wrap">
          <nav className="crumbs" aria-label="Хлебные крошки">
            <Link href="/">Главная</Link><span aria-hidden="true">/</span>
            <Link href={gasRangePath}>Газовые плиты</Link><span aria-hidden="true">/</span>
            <Link href={gasGuidePath}>Справочник</Link>
          </nav>
          <span className="oven-kicker">{emergency ? "Аварийная ситуация" : "Диагностика по симптому"}</span>
          <h1>{title}</h1>
          <p>{description}</p>
        </div>
      </section>
      <div className="oven-wrap">
        <section className="oven-section">
          <h2>{emergency ? "Что делать сейчас" : "Безопасные действия"}</h2>
          <p>{action}</p>
          {emergency ? (
            <p><a className="btn primary" href="tel:104">Аварийная газовая служба 104</a></p>
          ) : <>
            <p>{gasWorkBoundary}</p>
            <aside className="gas-safety-note">
              <AlertTriangle aria-hidden="true" size={20} />
              <div><strong>Если почувствовали запах газа</strong><p>{gasEmergencyGuidance}</p>
                <Link href={gasFaultPath("smell")}>Порядок действий при запахе газа →</Link></div>
            </aside>

          </>}
        </section>
        {!emergency && <section className="oven-section">
          <h2>Что подготовить к диагностике</h2>
          <p>Посмотрите полный индекс в паспорте плиты. Запишите, где появился симптом, какой режим был выбран и что произошло перед сбоем. Включать плиту ради проверки не нужно.</p>
          <p>{area === "gas"
            ? "Если симптом связан с горелкой, розжигом или управлением подачей газа, обращайтесь в уполномоченную организацию."
            : area === "electric"
              ? "Уточните, действительно ли духовка электрическая. Допустимость обслуживания её электрических узлов зависит от модели и доступа без вмешательства в газовую часть."
              : "Для подбора дверцы, стекла или узла управления понадобится точный индекс. По одному внешнему признаку модель детали определить нельзя."}</p>
          <p><Link className="gas-text-link" href={gasManualPath}>Найти руководство для своей модели →</Link></p>
          {area === "electric" && id !== "breaker" && (
            <p><Link className="gas-text-link" href={gasRangePath + "#prices"}>Оценка работ по электрической духовке →</Link></p>
          )}
        </section>}
        {!emergency && related.length > 0 && <section className="oven-section">
          <h2>Похожие симптомы</h2>
          <div className="oven-fault-grid">{related.map(([other, label, lead]) => (
            <Link key={other} href={gasFaultPath(other)}>
              <strong>{label}</strong><p>{lead}</p><span>Подробнее <ArrowUpRight size={15} aria-hidden="true" /></span>
            </Link>
          ))}</div>
        </section>}
        <p><Link className="gas-text-link" href={gasGuidePath}>Все симптомы →</Link></p>
      </div>
    </main>
  );
}
