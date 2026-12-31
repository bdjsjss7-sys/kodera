"use client";
import {CopyServiceSummary} from "./CopyServiceSummary";

import { useState } from "react";
import Link from "next/link";
import { phone } from "@/lib/catalog";
import { refrigeratorKindLabels, refrigeratorTariffs, refrigeratorWorks } from "@/lib/refrigerator-content";
import type { RefrigeratorKind, RefrigeratorModel } from "@/lib/refrigerator-catalog";
import type { RefrigeratorCatalogRow } from "@/lib/refrigerator-library";
import type { RefrigeratorSymptom } from "@/lib/refrigerator-diagnostics";
import type { RefrigeratorErrorCode } from "@/lib/refrigerator-error-codes";

const PAGE_SIZE = 24;
import {matchesSearch as matches} from "@/lib/interactive-search";
const unique = (values: string[]) => [...new Set(values)].sort((a,b) => a.localeCompare(b, "ru"));
const modelKey = ({brand, model}: Pick<RefrigeratorModel,"brand"|"model">) => JSON.stringify([brand, model]);

export function RefrigeratorCatalog({models}: {models: readonly RefrigeratorCatalogRow[]}) {
  const [query, setQuery] = useState("");
  const [brand, setBrand] = useState("");
  const [kind, setKind] = useState("");
  const [limit, setLimit] = useState(PAGE_SIZE);
  const filtered = models.filter(m => (!brand || m.brand === brand) && (!kind || m.kind === kind) && matches(query,m.brand,m.model));
  return <div className="fr-tool">
    <div className="fr-controls">
      <label>Марка или модель<input type="search" value={query} onChange={event => { setQuery(event.target.value); setLimit(PAGE_SIZE); }}/></label>
      <label>Производитель<select value={brand} onChange={event => { setBrand(event.target.value); setLimit(PAGE_SIZE); }}><option value="">Все производители</option>{unique(models.map(m=>m.brand)).map(name=><option key={name}>{name}</option>)}</select></label>
      <label>Тип техники<select value={kind} onChange={event => { setKind(event.target.value); setLimit(PAGE_SIZE); }}><option value="">Все типы</option>{unique(models.map(m=>m.kind)).map(k=><option key={k} value={k}>{refrigeratorKindLabels[k as RefrigeratorKind]}</option>)}</select></label>
    </div>
    {(query||brand||kind)&&<button className="btn" type="button" onClick={()=>{setQuery("");setBrand("");setKind("");setLimit(PAGE_SIZE);}}>Сбросить фильтры</button>}<p role="status">Найдено моделей: {filtered.length} из {models.length}</p>
    {filtered.length ? <ul className="fr-results">{filtered.slice(0,limit).map(m => <li key={modelKey(m)}>
      <strong>{m.brand} {m.model}</strong><span>{refrigeratorKindLabels[m.kind]}{m.region ? ` · ${m.region}` : ""}{m.market ? ` · ${m.market}` : ""}</span>
      <a href={m.source} rel="noreferrer">{m.sourceArchiveId ? `Архив источника · запись № ${m.sourceArchiveId}` : "Источник модели"}</a>{m.manualPath && <Link href={m.manualPath}>Руководство ({m.manualLanguage === "ru" ? "русский" : "английский"})</Link>}
    </li>)}</ul> : <p>Совпадений нет. Сверьте полный индекс на шильдике или измените фильтры.</p>}
    {limit < filtered.length && <button className="btn primary" type="button" onClick={()=>setLimit(limit+PAGE_SIZE)}>Показать ещё {Math.min(PAGE_SIZE,filtered.length-limit)}</button>}
  </div>;
}

export function RefrigeratorDiagnosticSearch({items, base}: {items: readonly RefrigeratorSymptom[]; base: string}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const filtered = items.filter(s=>(!category || s.category === category) && matches(query,s.title,...s.signs,...(s.keywords ?? [])));
  return <div className="fr-tool">
    <div className="fr-controls">
      <label>Опишите симптом<input type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Например, вода или щелчки"/></label>
      <label>Группа неисправностей<select value={category} onChange={e=>setCategory(e.target.value)}><option value="">Все группы</option>{unique(items.map(s=>s.category)).map(name=><option key={name}>{name}</option>)}</select></label>
    </div>
    <p role="status">Найдено симптомов: {filtered.length} из {items.length}</p>
    {filtered.length ? <div className="compact-fault-grid">{filtered.map(s=><details className="compact-fault" key={s.id}><summary><strong>{s.title}</strong><span aria-hidden="true">＋</span></summary><div className="fr-symptom-preview"><p>{s.signs[0]}</p><p>{s.safeActions[0]}</p><Link href={`${base}${s.id}/`}>Безопасные проверки и диагностика →</Link></div></details>)}</div> : <p>Симптом не найден. Попробуйте более короткое описание.</p>}
  </div>;
}

export function RefrigeratorErrorSearch({items, base}: {items: readonly RefrigeratorErrorCode[]; base: string}) {
  const [brand, setBrand] = useState("");
  const [query, setQuery] = useState("");
  const [model, setModel] = useState("");
  const [limit, setLimit] = useState(PAGE_SIZE);
  const filtered = items.filter(e=>(!brand || e.brand === brand) && matches(model,e.applicability) && matches(query,e.brand,e.code,e.title,e.applicability,...(e.aliases ?? [])));
  if (!items.length) return <p>Подтверждённых записей пока нет. Сфотографируйте дисплей и сверьте код с руководством по полному индексу модели.</p>;
  return <div className="fr-tool">
    <div className="fr-controls">
      <label>Код или описание<input type="search" value={query} onChange={e=>{setQuery(e.target.value);setLimit(PAGE_SIZE);}}/></label>
      <label>Производитель<select value={brand} onChange={e=>{setBrand(e.target.value);setModel("");setLimit(PAGE_SIZE);}}><option value="">Все производители</option>{unique(items.map(x=>x.brand)).map(name=><option key={name}>{name}</option>)}</select></label>
      <label>Модель или серия<input type="search" value={model} onChange={e=>{setModel(e.target.value);setLimit(PAGE_SIZE);}}/></label>
    </div>
    {(query||brand||model)&&<button className="btn" type="button" onClick={()=>{setQuery("");setBrand("");setModel("");setLimit(PAGE_SIZE);}}>Сбросить фильтры</button>}<p role="status">Найдено кодов: {filtered.length} из {items.length}</p>
    {filtered.length ? <ul className="fr-results">{filtered.slice(0,limit).map(e=><li key={e.id}><Link href={`${base}${e.id}/`}><strong>{e.brand} · {e.code}</strong></Link><span>{e.title}</span><small>{e.applicability}</small></li>)}</ul> : <p>Совпадений нет. Сверьте написание кода и область его применимости.</p>}
    {limit < filtered.length && <button className="btn primary" type="button" onClick={()=>setLimit(limit+PAGE_SIZE)}>Показать ещё {Math.min(PAGE_SIZE,filtered.length-limit)}</button>}
  </div>;
}

const workByCategory: Record<RefrigeratorSymptom["category"], readonly string[]> = {
  "Питание и управление": ["control","cooling"],
  "Температура": ["cooling","control","air","door"],
  "Наледь и оттайка": ["air","door","control"],
  "Вода и лёд": ["drain","door","air"],
  "Шум и вибрация": ["air","cooling","door"],
  "Дверь и уход": ["door"],
};

const waterFeaturesSymptom = "ne-rabotaet-ldogenerator";
const compactTypes = new Set(["single","upright-freezer","chest-freezer"]);

export function RefrigeratorCalculator({models, symptoms}: {
  models: readonly Pick<RefrigeratorModel,"brand"|"model"|"kind">[];
  symptoms: readonly Pick<RefrigeratorSymptom,"id"|"title"|"category">[];
}) {
  const [kind, setKind] = useState("");
  const [brand, setBrand] = useState("");
  const [model, setModel] = useState("");
  const [symptom, setSymptom] = useState("");
  const [work, setWork] = useState("");
  const [installation, setInstallation] = useState("");
  const pool = models.filter(m=>!kind || m.kind===kind);
  const modelOptions = pool.filter(m=>m.brand===brand);
  const selectedModel = modelOptions.find(m=>modelKey(m)===model);
  const effectiveKind = kind || selectedModel?.kind || "";
  const availableSymptoms = symptoms.filter(s=>!compactTypes.has(effectiveKind) || s.id!==waterFeaturesSymptom);
  const selectedSymptom = availableSymptoms.find(s=>s.id===symptom);
  const workIds = selectedSymptom && workByCategory[selectedSymptom.category];
  const works = refrigeratorWorks.filter(w=>!workIds || workIds.includes(w.id));
  const selectedWork = works.find(w=>w.id===work);
  const amount = selectedWork && refrigeratorTariffs[selectedWork.id]?.labourByn;
  const summary = [
    effectiveKind && refrigeratorKindLabels[effectiveKind as RefrigeratorKind],
    brand, selectedModel?.model, selectedSymptom?.title,
    selectedWork?.name, installation,
  ].filter(Boolean);
  function resetConfiguration() {
    setSymptom("");
    setWork("");
    setInstallation("");
  }
  return <div className="fr-tool fr-calculator">
    <div className="fr-controls">
      <label>Тип холодильника<select value={kind} onChange={e=>{setKind(e.target.value);setBrand("");setModel("");resetConfiguration();}}><option value="">Тип не уточнён</option>{Object.entries(refrigeratorKindLabels).map(([id,title])=><option key={id} value={id}>{title}</option>)}</select></label>
      <label>Производитель<select value={brand} onChange={e=>{setBrand(e.target.value);setModel("");resetConfiguration();}}><option value="">Марка не выбрана</option>{unique(pool.map(m=>m.brand)).map(name=><option key={name}>{name}</option>)}</select></label>
      <label>Модель<select value={model} disabled={!brand} onChange={e=>{setModel(e.target.value);resetConfiguration();}}><option value="">Модель не выбрана</option>{modelOptions.map(m=><option key={modelKey(m)} value={modelKey(m)}>{m.model}</option>)}</select></label>
      <label>Основной симптом<select value={symptom} onChange={e=>{setSymptom(e.target.value);setWork("");}}><option value="">Симптом не выбран</option>{availableSymptoms.map(s=><option key={s.id} value={s.id}>{s.title}</option>)}</select></label>
      <label>Направление диагностики<select value={work} onChange={e=>setWork(e.target.value)}><option value="">Определит мастер</option>{works.map(w=><option key={w.id} value={w.id}>{w.name}</option>)}</select></label>
      <label>Дополнительно к обращению<select value={installation} onChange={e=>setInstallation(e.target.value)}><option value="">Без уточнений</option>{(!effectiveKind || effectiveKind==="built-in") && <option>Уточнить доступ к встроенной технике</option>}<option>Согласовать подбор детали по шильдику</option></select></label>
    </div>
    <div className="fr-estimate" role="status">
      <strong>{amount === undefined ? "Стоимость уточняется после диагностики" : `Работа от ${new Intl.NumberFormat("ru-BY").format(amount)} BYN`}</strong>
      {summary.length>0 && <p>{summary.join(" · ")}</p>}
      <p>Подбор деталей и дополнительные работы согласуются отдельно.</p>
    </div>
    <a className="btn primary" href={`tel:${phone}`}>Обсудить с мастером</a>
    <CopyServiceSummary category="Холодильник" fields={summary}/>
  </div>;
}
