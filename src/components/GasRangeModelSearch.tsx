"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, BookOpen, Search } from "lucide-react";
import { gasManualPath } from "@/lib/gas-range";
import type { GasRangeModel } from "@/lib/gas-range-catalog";

type CatalogRow = GasRangeModel & { href: string };
const pageSize = 12;
const normalize = (value: string) => value.toLocaleLowerCase("ru-BY").replace(/[^a-zа-яё0-9]/g, "");

export function GasRangeModelSearch({ models, brand }: { models: readonly CatalogRow[]; brand?: string }) {
  const [query, setQuery] = useState("");
  const [maker, setMaker] = useState("");
  const [kind, setKind] = useState("");
  const [language, setLanguage] = useState("");
  const [limit, setLimit] = useState(pageSize);
  const brands = [...new Set(models.map(model => model.brand))].sort();
  const terms = query.split(/\s+/).map(normalize).filter(Boolean);
  const rows = models.filter(model => (!maker || model.brand === maker) && (!kind || model.kind === kind)
    && (!language || model.manual?.language === language)
    && terms.every(term => normalize(model.brand + (model.brand === "GEFEST" ? "Гефест" : "") + model.model).includes(term)));
  const countManuals = (records: readonly CatalogRow[]) => new Set(records.flatMap(row => row.manual ? [row.manual.url] : [])).size;

  return (
    <section id="models" className="oven-section gas-models">
      <span className="oven-kicker"><BookOpen size={16} aria-hidden="true" /> Модели и документация</span>
      <h2>{brand ? `Модели ${brand} и инструкции` : "Каталог моделей и инструкций"}</h2>
      <p>Введите марку или полный индекс плиты с паспорта. По индексу можно проверить тип духовки и наличие руководства.</p>
      <p className="gas-count-summary">
        <strong>{models.length}</strong> моделей · <strong>{countManuals(models)}</strong> руководств
      </p>
      {models.length > 0 ? <>
        <div className="gas-model-controls manual-controls">
          <label className="oven-label">
            Найти модель
            <span className="oven-search-box">
              <Search size={20} aria-hidden="true" />
              <input type="search" value={query} onChange={event => {
                setQuery(event.target.value);
                setLimit(pageSize);
              }} placeholder="Марка или индекс модели" />
            </span>
          </label>
          {!brand && <label className="oven-label">Производитель
            <select value={maker} onChange={event => { setMaker(event.target.value); setLimit(pageSize); }}>
              <option value="">Все марки</option>
              {brands.map(name => <option key={name}>{name}</option>)}
            </select>
          </label>}
          <label className="oven-label">Тип духовки
            <select value={kind} onChange={event => { setKind(event.target.value); setLimit(pageSize); }}>
              <option value="">Все типы</option>
              <option value="gas">Газовая</option>
              <option value="mixed">Электрическая</option>
            </select>
          </label>
          <label className="oven-label">Язык инструкции
            <select value={language} onChange={event => { setLanguage(event.target.value); setLimit(pageSize); }}>
              <option value="">Все модели</option>
              <option value="ru">Русский</option>
              <option value="en">English</option>
            </select>
          </label>
        </div>
        <div className="manual-result-row">
          <p role="status">Найдено: {rows.length} из {models.length} · руководств: {countManuals(rows)}</p>
          {(query || maker || kind || language) && <button type="button" className="oven-show-all" onClick={() => {
            setQuery(""); setMaker(""); setKind(""); setLanguage(""); setLimit(pageSize);
          }}>Сбросить фильтры</button>}
        </div>
        <div className="manual-grid">
          {rows.slice(0, limit).map(model => (
            <Link className="manual-card" key={model.href} href={model.href}>
              <small>{model.brand} · {model.kind === "gas" ? "газовая духовка" : "электрическая духовка"}</small>
              <strong>{model.model}</strong>
              <span>{model.manual ? model.manual.language === "ru" ? "Руководство на русском" : "Руководство на английском"
                : "Руководство пока не подтверждено"}</span>
              <b>Открыть карточку <ArrowUpRight size={15} aria-hidden="true" /></b>
            </Link>
          ))}
        </div>
        {!rows.length && <p>Совпадений нет. Проверьте индекс или сбросьте фильтры.</p>}
        {rows.length > limit && <button type="button" className="oven-show-all" onClick={() => setLimit(limit + pageSize)}>
          Показать ещё {Math.min(pageSize, rows.length - limit)}
        </button>}
      </> : <p>В каталоге пока нет моделей этой марки. Сверьте индекс с паспортом плиты и воспользуйтесь поиском производителя.</p>}
      <p><Link className="gas-text-link" href={gasManualPath}>Перейти в библиотеку инструкций →</Link></p>
    </section>
  );
}
