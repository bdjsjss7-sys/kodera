"use client";
import {CopyServiceSummary} from "./CopyServiceSummary";

import { useState } from "react";
import Link from "next/link";
import { phone } from "@/lib/catalog";
import { microwaveKindLabels, microwaveControlLabels, microwaveTariffs, microwaveWorks } from "@/lib/microwave-content";
import type { MicrowaveKind, MicrowaveModel } from "@/lib/microwave-catalog";
import type { MicrowaveCatalogRow } from "@/lib/microwave-library";
import type { MicrowaveSymptom } from "@/lib/microwave-diagnostics";
import type { MicrowaveErrorCode } from "@/lib/microwave-error-codes";

const PAGE_SIZE = 24;
import {matchesSearch as matches} from "@/lib/interactive-search";
const unique = (values: string[]) => [...new Set(values)].sort((a,b) => a.localeCompare(b, "ru"));
const modelKey = ({brand, model}: Pick<MicrowaveModel,"brand"|"model">) => JSON.stringify([brand, model]);

export function MicrowaveCatalog({models}: {models: readonly MicrowaveCatalogRow[]}) {
  const [query, setQuery] = useState("");
  const [brand, setBrand] = useState("");
  const [kind, setKind] = useState("");
  const [limit, setLimit] = useState(PAGE_SIZE);
  const filtered = models.filter(m => (!brand || m.brand === brand) && (!kind || m.kind === kind) && matches(query,m.brand,m.model));
  return <div className="mw-tool">
    <div className="mw-controls">
      <label>Марка или модель<input type="search" value={query} onChange={event => { setQuery(event.target.value); setLimit(PAGE_SIZE); }}/></label>
      <label>Производитель<select value={brand} onChange={event => { setBrand(event.target.value); setLimit(PAGE_SIZE); }}><option value="">Все производители</option>{unique(models.map(m=>m.brand)).map(name=><option key={name}>{name}</option>)}</select></label>
      <label>Тип техники<select value={kind} onChange={event => { setKind(event.target.value); setLimit(PAGE_SIZE); }}><option value="">Все типы</option>{unique(models.map(m=>m.kind)).map(k=><option key={k} value={k}>{microwaveKindLabels[k as MicrowaveKind]}</option>)}</select></label>
    </div>
    {(query || brand || kind) && <button className="btn" type="button" onClick={()=>{setQuery("");setBrand("");setKind("");setLimit(PAGE_SIZE);}}>Сбросить фильтры</button>}
    <p role="status">Найдено моделей: {filtered.length} из {models.length}</p>
    {filtered.length ? <ul className="mw-results">{filtered.slice(0,limit).map(m => <li key={modelKey(m)}>
      <strong>{m.brand} {m.model}</strong><span>{microwaveKindLabels[m.kind]}{m.region ? ` · ${m.region}` : ""}{m.market ? ` · ${m.market}` : ""}</span>
      {(m.installation || m.controls || m.inverter) && <small>{[
        m.installation==="built-in" ? "Встраиваемая" : m.installation==="freestanding" ? "Отдельностоящая" : "",
        m.controls && microwaveControlLabels[m.controls],
        m.inverter && "Инвертор",
      ].filter(Boolean).join(" · ")}</small>}
      <a href={m.source} rel="noreferrer">{m.sourceArchiveId ? `Архив источника · запись № ${m.sourceArchiveId}` : "Источник модели"}</a>{m.manualPath && <Link href={m.manualPath}>Руководство ({m.manualLanguage === "ru" ? "русский" : "английский"})</Link>}
    </li>)}</ul> : <p>Совпадений нет. Сверьте полный индекс на шильдике или измените фильтры.</p>}
    {limit < filtered.length && <button className="btn primary" type="button" onClick={()=>setLimit(limit+PAGE_SIZE)}>Показать ещё {Math.min(PAGE_SIZE,filtered.length-limit)}</button>}
  </div>;
}

export function MicrowaveDiagnosticSearch({items, base}: {items: readonly MicrowaveSymptom[]; base: string}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const filtered = items.filter(s=>(!category || s.category === category) && matches(query,s.title,...s.signs,...(s.keywords ?? [])));
  return <div className="mw-tool">
    <div className="mw-controls">
      <label>Опишите симптом<input type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Например, вода или щелчки"/></label>
      <label>Группа неисправностей<select value={category} onChange={e=>setCategory(e.target.value)}><option value="">Все группы</option>{unique(items.map(s=>s.category)).map(name=><option key={name}>{name}</option>)}</select></label>
    </div>
    <p role="status">Найдено симптомов: {filtered.length} из {items.length}</p>
    {filtered.length ? <div className="compact-fault-grid">{filtered.map(s=><details className="compact-fault" key={s.id}><summary><strong>{s.title}</strong><span aria-hidden="true">＋</span></summary><div className="mw-symptom-preview"><p>{s.signs[0]}</p><p>{s.safeActions[0]}</p><Link href={`${base}${s.id}/`}>Безопасные проверки и диагностика →</Link></div></details>)}</div> : <p>Симптом не найден. Попробуйте более короткое описание.</p>}
  </div>;
}

export function MicrowaveErrorSearch({items, base, pageSize=PAGE_SIZE}: {items: readonly MicrowaveErrorCode[]; base: string; pageSize?: number}) {
  const [brand, setBrand] = useState("");
  const [query, setQuery] = useState("");
  const [model, setModel] = useState("");
  const [limit, setLimit] = useState(pageSize);
  const filtered = items.filter(e=>(!brand || e.brand === brand) && matches(model,e.applicability) && matches(query,e.brand,e.code,e.title,e.applicability,...(e.aliases ?? [])));
  if (!items.length) return <p>Подтверждённых записей пока нет. Сфотографируйте дисплей и сверьте код с руководством по полному индексу модели.</p>;
  return <div className="mw-tool">
    <div className="mw-controls">
      <label>Код или описание<input type="search" value={query} onChange={e=>{setQuery(e.target.value);setLimit(pageSize);}}/></label>
      <label>Производитель<select value={brand} onChange={e=>{setBrand(e.target.value);setModel("");setLimit(pageSize);}}><option value="">Все производители</option>{unique(items.map(x=>x.brand)).map(name=><option key={name}>{name}</option>)}</select></label>
      <label>Модель или серия<input type="search" value={model} onChange={e=>{setModel(e.target.value);setLimit(pageSize);}}/></label>
    </div>
    {(query||brand||model)&&<button className="btn" type="button" onClick={()=>{setQuery("");setBrand("");setModel("");setLimit(pageSize);}}>Сбросить фильтры</button>}<p role="status">Найдено кодов: {filtered.length} из {items.length}</p>
    {filtered.length ? <ul className="mw-results">{filtered.slice(0,limit).map(e=><li key={e.id}><Link href={`${base}${e.id}/`}><strong>{e.brand} · {e.code}</strong></Link><span>{e.title}</span><small>{e.applicability}</small></li>)}</ul> : <p>Совпадений нет. Сверьте написание кода и область его применимости.</p>}
    {limit < filtered.length && <button className="btn primary" type="button" onClick={()=>setLimit(limit+pageSize)}>Показать ещё {Math.min(pageSize,filtered.length-limit)}</button>}
  </div>;
}

const safetyCriticalSymptoms = new Set([
  "iskrit", "zapah-gari", "samoproizvolnyy-zapusk", "vybivaet-avtomat",
  "ne-zakryvaetsya-dvertsa", "ne-opredelyaet-dvertsu", "povrezhdeno-pokrytie-kamery",
]);

export function MicrowaveCalculator({models, symptoms}: {
  models: readonly Pick<MicrowaveModel,"brand"|"model"|"kind"|"controls"|"inverter"|"installation"|"grill"|"convection">[];
  symptoms: readonly Pick<MicrowaveSymptom,"id"|"title"|"category">[];
}) {
  const [kind, setKind] = useState("");
  const [brand, setBrand] = useState("");
  const [model, setModel] = useState("");
  const [symptom, setSymptom] = useState("");
  const [work, setWork] = useState("");
  const [installation, setInstallation] = useState("");
  const [mount, setMount] = useState("");
  const [controls, setControls] = useState("");
  const pool = models.filter(m=>{
    const fitsMode = !kind || m.kind===kind || (kind==="inverter" && m.inverter===true)
      || (kind==="grill" && m.grill===true) || (kind==="convection" && m.convection===true);
    return fitsMode && (!mount || !m.installation || m.installation===mount);
  });
  const modelOptions = pool.filter(m=>m.brand===brand);
  const selectedModel = modelOptions.find(m=>modelKey(m)===model);
  const effectiveKind = selectedModel?.kind || (kind==="inverter" ? "" : kind);
  const inverter = kind==="inverter" || selectedModel?.inverter===true;
  const controlType = selectedModel?.controls || controls;
  const effectiveMount = selectedModel?.installation || mount;
  const supportsGrill = kind==="grill" || effectiveKind==="grill" || selectedModel?.grill===true;
  const supportsConvection = kind==="convection" || effectiveKind==="convection" || selectedModel?.convection===true;
  const availableSymptoms = symptoms.filter(s=>
    (s.id!=="ne-rabotaet-gril" || supportsGrill || !effectiveKind || effectiveKind==="microwave") &&
    (s.id!=="ne-rabotaet-konvektsiya" || supportsConvection || !effectiveKind || effectiveKind==="microwave") &&
    (s.id!=="problemy-invertora" || inverter || !effectiveKind || effectiveKind==="microwave") &&
    (!/сенсор/i.test(s.title) || !controlType || controlType==="touch") &&
    (!/механическ/i.test(s.title) || !controlType || controlType==="mechanical")
  );
  const selectedSymptom = availableSymptoms.find(s=>s.id===symptom);
  const unsafe = !!selectedSymptom && safetyCriticalSymptoms.has(selectedSymptom.id);
  const works = microwaveWorks.filter(w=>
    (!unsafe || w.id==="diagnostics") &&
    (w.id!=="grill" || supportsGrill) &&
    (w.id!=="convection" || supportsConvection) &&
    (w.id!=="inverter" || inverter)
  );
  const selectedWork = works.find(w=>w.id===work);
  const amount = !unsafe && selectedWork ? microwaveTariffs[selectedWork.id]?.labourByn : undefined;
  const summary = [
    effectiveKind && microwaveKindLabels[effectiveKind as MicrowaveKind], inverter && "Инверторная",
    brand, selectedModel?.model, effectiveMount && (effectiveMount==="built-in" ? "Встраиваемая" : "Отдельностоящая"), controlType && microwaveControlLabels[controlType as keyof typeof microwaveControlLabels], selectedSymptom?.title,
    selectedWork?.name, installation,
  ].filter(Boolean);
  function resetConfiguration() {
    setSymptom("");
    setWork("");
    setInstallation("");
  }
  return <div className="mw-tool mw-calculator">
    <div className="mw-controls">
      <label>Тип микроволновой печи<select value={kind} onChange={e=>{setKind(e.target.value);setBrand("");setModel("");setControls("");resetConfiguration();}}><option value="">Тип не уточнён</option>{Object.entries(microwaveKindLabels).filter(([id])=>id!=="microwave").map(([id,title])=><option key={id} value={id}>{title}</option>)}<option value="inverter">Инверторная</option></select></label>
      <label>Установка<select value={mount} onChange={e=>{setMount(e.target.value);setBrand("");setModel("");setControls("");resetConfiguration();}}><option value="">Не уточнена</option><option value="freestanding">Отдельностоящая</option><option value="built-in">Встраиваемая</option></select></label>
      <label>Производитель<select value={brand} onChange={e=>{setBrand(e.target.value);setModel("");setControls("");resetConfiguration();}}><option value="">Марка не выбрана</option>{unique(pool.map(m=>m.brand)).map(name=><option key={name}>{name}</option>)}</select></label>
      <label>Модель<select value={model} disabled={!brand} onChange={e=>{setModel(e.target.value);setControls("");resetConfiguration();}}><option value="">Модель не выбрана</option>{modelOptions.map(m=><option key={modelKey(m)} value={modelKey(m)}>{m.model}</option>)}</select></label>
      <label>Тип управления<select value={controlType} disabled={!!selectedModel?.controls} onChange={e=>{setControls(e.target.value);resetConfiguration();}}><option value="">Не уточнён</option>{Object.entries(microwaveControlLabels).map(([id,title])=><option key={id} value={id}>{title}</option>)}</select></label>
      <label>Основной симптом<select value={symptom} onChange={e=>{setSymptom(e.target.value);setWork("");}}><option value="">Симптом не выбран</option>{availableSymptoms.map(s=><option key={s.id} value={s.id}>{s.title}</option>)}</select></label>
      <label>Направление диагностики<select value={work} onChange={e=>setWork(e.target.value)}><option value="">Определит мастер</option>{works.map(w=><option key={w.id} value={w.id}>{w.name}</option>)}</select></label>
      <label>Дополнительно к обращению<select value={installation} onChange={e=>setInstallation(e.target.value)}><option value="">Без уточнений</option>{effectiveMount!=="freestanding" && <option>Уточнить доступ к встроенной технике</option>}<option>Согласовать подбор детали по шильдику</option></select></label>
    </div>
    <p>Специальные работы доступны для выбранного режима или подтверждённой комплектации модели.</p>
    <div className="mw-estimate" role="status">
      <strong>{amount === undefined ? "Стоимость уточняется после диагностики" : `Работа от ${new Intl.NumberFormat("ru-BY").format(amount)} BYN`}</strong>
      {summary.length>0 && <p>{summary.join(" · ")}</p>}
      {unsafe && <p>Прекратите эксплуатацию. Отключите питание, если это безопасно, и не включайте печь повторно до проверки.</p>}
      <p>Подбор деталей и дополнительные работы согласуются отдельно.</p>
    </div>
    <a className="btn primary" href={`tel:${phone}`}>Обсудить с мастером</a>
    {!unsafe&&<CopyServiceSummary category="Микроволновая печь" fields={summary}/>}
  </div>;
}
