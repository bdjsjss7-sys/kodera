"use client";

import { useId, useState } from "react";
import Link from "next/link";
import type { RemainingSection } from "@/lib/remaining-types";
import styles from "./remaining-service.module.css";

const key = (value: string) => value.normalize("NFKC").toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");

export function RemainingModels({ models, types }: Pick<RemainingSection, "models" | "types">) {
  const [query, setQuery] = useState("");
  const [brand, setBrand] = useState("");
  const [kind, setKind] = useState("");
  const [limit, setLimit] = useState(8);
  const search = key(query);
  const matches = models.filter(model => (!brand || model.brand === brand) && (!kind || model.kind === kind)
    && key(model.brand + model.model).includes(search));
  const brands = [...new Set(models.map(model => model.brand))].sort();
  return <>
    <div className={styles.filters}>
      <label>Модель<input type="search" placeholder="Марка или обозначение" value={query} onChange={event => { setQuery(event.target.value); setLimit(8); }} /></label>
      <label>Производитель<select value={brand} onChange={event => { setBrand(event.target.value); setLimit(8); }}>
        <option value="">Все производители</option>{brands.map(name => <option key={name}>{name}</option>)}
      </select></label>
      <label>Тип техники<select value={kind} onChange={event => { setKind(event.target.value); setLimit(8); }}>
        <option value="">Все типы</option>{types.filter(([id]) => models.some(model => model.kind === id)).map(([id, title]) => <option key={id} value={id}>{title}</option>)}
      </select></label>
    </div>
    <p role="status">Найдено: {matches.length} из {models.length}</p>
    <ul className={styles.cards}>{matches.slice(0, limit).map(model => (
      <li key={model.brand + model.model}>
        <small>{model.brand}</small><h3>{model.model}</h3>
        <a href={model.source}>Источник обозначения модели</a>
        {model.manual && <a href={model.manual}>Инструкция{model.language ? ` · ${model.language}` : ""}</a>}
      </li>
    ))}</ul>
    {!matches.length && <p>Совпадений нет. Проверьте индекс или сбросьте фильтры.</p>}
    {limit < matches.length && <button className={styles.outline} type="button" onClick={() => setLimit(limit + 8)}>Показать ещё</button>}
  </>;
}

export function RemainingEstimate({ faults, guide, types }: Pick<RemainingSection, "faults" | "guide" | "types">) {
  const uid = useId();
  const [type, setType] = useState("");
  const [symptom, setSymptom] = useState("");
  const fault = faults.find(item => item.id === symptom);
  return <div className={styles.estimate}>
    <div className={styles.filters}>
      <label htmlFor={uid + "type"}>Тип прибора<select id={uid + "type"} value={type} onChange={event => setType(event.target.value)}>
        <option value="">Выберите тип</option>{types.map(([id, title]) => <option key={id} value={id}>{title}</option>)}
      </select></label>
      <label htmlFor={uid + "symptom"}>Что случилось<select id={uid + "symptom"} value={symptom} onChange={event => setSymptom(event.target.value)}>
        <option value="">Выберите симптом</option>{faults.map(item => <option key={item.id} value={item.id}>{item.title}</option>)}
      </select></label>
    </div>
    <p role="status">{type && fault ? `${types.find(([id]) => id === type)?.[1]} · ${fault.title}. Стоимость по согласованию после диагностики.` : "Укажите тип и симптом, чтобы открыть подходящий материал."}</p>
    {type && fault && <Link href={`${guide}#${fault.id}`}>Читать о симптоме</Link>}
  </div>;
}
