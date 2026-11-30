"use client";

import { useState } from "react";
import Link from "next/link";
import { AlertTriangle, ArrowUpRight, Search } from "lucide-react";
import {
  gasEmergencyGuidance, gasFaultArea, gasFaultPath, gasFaults, gasGuidePath, gasWorkBoundary,
  type GasFaultId,
} from "@/lib/gas-range";

const aliases: Partial<Record<GasFaultId, string>> = {
  ignition: "нет искры не зажигается",
  flame: "тухнет не держит",
  oven: "не греет духовка",
  smell: "утечка пахнет газом запах газа",
  spark: "трещит щелкает",
  soot: "чёрный налёт",
  breaker: "выбивает пробки",
};
const groupLabels = { gas: "Газ и розжиг", electric: "Электрическая духовка", shared: "Дверца и управление" };
const normalize = (text: string) => text.toLowerCase().replace(/ё/g, "е").trim();

export function GasFaultSearch({ guide = false }: { guide?: boolean }) {
  const [query, setQuery] = useState("");
  const [area, setArea] = useState<"all" | keyof typeof groupLabels>("all");
  const [expanded, setExpanded] = useState(false);
  const tokens = normalize(query).split(/\s+/).filter(Boolean);
  const rows = gasFaults.filter(([id, title, description]) => {
    const text = normalize([title, description, aliases[id]].join(" "));
    return (area === "all" || gasFaultArea(id) === area) && tokens.every(token => text.includes(token));
  });
  const visible = guide || expanded || tokens.length ? rows : rows.slice(0, 6);
  return (
    <section id="diagnostics" className="oven-section gas-diagnostics">
      <span className="oven-kicker">Справочник симптомов</span>
      <h2>Что случилось с плитой?</h2>
      <p>Подберите описание по наблюдаемому признаку. Точную причину определяет специалист.</p>
      <div className="gas-diagnostic-controls">
        <label className="oven-label">
          Поиск симптома
          <span className="oven-search-box">
            <Search size={20} aria-hidden="true" />
            <input type="search" value={query} onChange={event => {
              setQuery(event.target.value);
              setExpanded(false);
            }} placeholder="Например, гаснет конфорка" />
          </span>
        </label>
        <label className="oven-label">
          Узел плиты
          <select value={area} onChange={event => {
            setArea(event.target.value as typeof area);
            setExpanded(false);
          }}>
            <option value="all">Все узлы</option>
            {Object.entries(groupLabels).map(([id, label]) => <option key={id} value={id}>{label}</option>)}
          </select>
        </label>
      </div>
      <p role="status">Найдено: {rows.length}</p>
      <div className="oven-fault-grid">
        {visible.map(([id, title, description]) => (
          <Link className={id === "smell" ? "gas-danger-card" : undefined} key={id} href={gasFaultPath(id)}>
            <small>{id === "smell" ? "Аварийная ситуация" : groupLabels[gasFaultArea(id)]}</small>
            <strong>{title}</strong>
            <p>{description}</p>
            <span>Безопасные действия <ArrowUpRight size={15} aria-hidden="true" /></span>
          </Link>
        ))}
      </div>
      {!rows.length && <p>Совпадений нет. Измените запрос или выберите другой узел.</p>}
      {!guide && !tokens.length && rows.length > 6 && (
        <button type="button" className="oven-show-all" onClick={() => setExpanded(!expanded)} aria-expanded={expanded}>
          {expanded ? "Свернуть" : `Все неисправности (${rows.length})`}
        </button>
      )}
      {!guide && <p><Link className="gas-text-link" href={gasGuidePath}>Открыть справочник газовых и комбинированных плит →</Link></p>}
    </section>
  );
}

function quotedAmount(value: string) {
  if (!/^\d{1,5}([.,]\d{1,2})?$/.test(value.trim())) return undefined;
  const amount = Number(value.replace(",", "."));
  return amount <= 10000 ? Math.round(amount * 100) : undefined;
}

function GasRangeEstimate() {
  const [type, setType] = useState("");
  const [symptom, setSymptom] = useState<GasFaultId | "">("");
  const [labor, setLabor] = useState("");
  const [parts, setParts] = useState("");
  const [visit, setVisit] = useState("");
  const selected = gasFaults.find(([id]) => id === symptom);
  const eligible = type === "mixed" && (symptom === "electric" || symptom === "fan" || symptom === "uneven-electric");
  const laborCost = quotedAmount(labor);
  const partsCost = quotedAmount(parts.trim() || "0");
  const visitCost = quotedAmount(visit.trim() || "0");
  const total = laborCost !== undefined && partsCost !== undefined && visitCost !== undefined
    ? (laborCost + partsCost + visitCost) / 100 : undefined;
  return (
    <section id="prices" className="oven-section gas-prices">
      <span className="oven-kicker">Стоимость в BYN</span>
      <h2>Оценка стоимости ремонта</h2>
      <p>Выберите тип плиты и симптом. Для согласованных работ по электрической духовке можно сложить озвученные вам суммы.</p>
      <div className="hob-calc">
        <div className="hob-calc-fields">
          <label className="oven-label">Тип плиты
            <select value={type} onChange={event => setType(event.target.value)}>
              <option value="">Выберите тип</option>
              <option value="gas">Газовая с газовой духовкой</option>
              <option value="mixed">Комбинированная с электрической духовкой</option>
              <option value="unknown">Тип пока неизвестен</option>
            </select>
          </label>
          <label className="oven-label">Неисправность
            <select value={symptom} onChange={event => setSymptom(event.target.value as typeof symptom)}>
              <option value="">Выберите симптом</option>
              {gasFaults.map(([id, title]) => <option key={id} value={id}>{title}</option>)}
            </select>
          </label>
          {eligible && <>
            <label className="oven-label">Работы по согласованной смете, BYN
              <input inputMode="decimal" value={labor} onChange={event => setLabor(event.target.value)} placeholder="Введите сумму" />
            </label>
            <label className="oven-label">Детали, BYN
              <input inputMode="decimal" value={parts} onChange={event => setParts(event.target.value)} placeholder="0" />
            </label>
            <label className="oven-label">Выезд, BYN
              <input inputMode="decimal" value={visit} onChange={event => setVisit(event.target.value)} placeholder="0" />
            </label>
          </>}
        </div>
        <div className="hob-calc-result" aria-live="polite">
          {symptom === "smell" ? <>
            <AlertTriangle aria-hidden="true" />
            <h3>Аварийная ситуация</h3>
            <p>{gasEmergencyGuidance}</p>
          </> : <>
            <h3>{type && selected ? "Стоимость по согласованию" : "Выберите тип и симптом"}</h3>
            {eligible && <output>{
              total !== undefined ? `${total.toLocaleString("ru-BY", { maximumFractionDigits: 2 })} BYN`
                : labor.trim() || partsCost === undefined || visitCost === undefined
                  ? "Проверьте суммы: от 0 до 10 000 BYN, до двух знаков после запятой."
                  : "Введите согласованную стоимость работ."
            }</output>}
            {selected && <p>{selected[3]}</p>}
            {eligible
              ? <p>Итог из введённых сумм. Работы возможны только без вмешательства в газовую часть. Доступ и стоимость подтверждаются при обращении.</p>
              : <p>{gasWorkBoundary} Числовая оценка для этого случая недоступна.</p>}
            {eligible && <a className="btn primary" href="#contact">Уточнить условия</a>}
          </>}
        </div>
      </div>
    </section>
  );
}

export function GasRangeTools() {
  return <><GasFaultSearch /><GasRangeEstimate /></>;
}
