"use client";
import {CopyServiceSummary} from "./CopyServiceSummary";

import { useState } from "react";
import Link from "next/link";
import { phone } from "@/lib/catalog";
import {
  rangeHoodKindLabels, rangeHoodInstallationLabels, rangeHoodVentilationLabels,
  rangeHoodControlLabels, rangeHoodTariffs, rangeHoodWorks,
} from "@/lib/range-hood-content";
import type { RangeHoodModel } from "@/lib/range-hood-catalog";
import type { RangeHoodCatalogRow } from "@/lib/range-hood-library";
import type { RangeHoodSymptom } from "@/lib/range-hood-diagnostics";
import { rangeHoodIndicatorKinds, type RangeHoodErrorCode } from "@/lib/range-hood-error-codes";

const PAGE_SIZE = 24;
import {matchesSearch as matches} from "@/lib/interactive-search";
const unique = (values: string[]) => [...new Set(values)].sort((a,b) => a.localeCompare(b, "ru"));
const modelKey = ({brand, model}: Pick<RangeHoodModel,"brand"|"model">) => JSON.stringify([brand, model]);

const catalogAxes = {
  kind: { title: "Конструкция", labels: rangeHoodKindLabels },
  installation: { title: "Монтаж", labels: rangeHoodInstallationLabels },
  ventilation: { title: "Режим вентиляции", labels: rangeHoodVentilationLabels },
  controls: { title: "Управление", labels: rangeHoodControlLabels },
} as const;
type Axis = keyof typeof catalogAxes;
const axes = Object.keys(catalogAxes) as Axis[];
const noFilters: Record<Axis,string> = {kind:"",installation:"",ventilation:"",controls:""};

function axisMatches(axis: Axis, selected: string, value: string | undefined) {
  return !selected || selected===value || (axis==="ventilation" && value==="both");
}

function axisLabel(axis: Axis, value: string) {
  return (catalogAxes[axis].labels as Record<string,string>)[value];
}

export function RangeHoodCatalog({models}: {models: readonly RangeHoodCatalogRow[]}) {
  const [query, setQuery] = useState("");
  const [brand, setBrand] = useState("");
  const [filters, setFilters] = useState(noFilters);
  const [width, setWidth] = useState("");
  const [limit, setLimit] = useState(PAGE_SIZE);
  const filtered = models.filter(m =>
    (!brand || m.brand===brand) && (!width || String(m.widthCm)===width) &&
    axes.every(axis=>axisMatches(axis,filters[axis],m[axis])) && matches(query,m.brand,m.model,m.designation ?? "")
  );
  return <div className="rh-tool">
    <div className="rh-controls">
      <label>Марка или модель<input type="search" value={query} onChange={event=>{setQuery(event.target.value);setLimit(PAGE_SIZE);}}/></label>
      <label>Производитель<select value={brand} onChange={event=>{setBrand(event.target.value);setLimit(PAGE_SIZE);}}><option value="">Все производители</option>{unique(models.map(m=>m.brand)).map(name=><option key={name}>{name}</option>)}</select></label>
      {axes.map(axis=>{
        const values = Object.keys(catalogAxes[axis].labels).filter(value=>models.some(m=>axisMatches(axis,value,m[axis])));
        return values.length>0 && <label key={axis}>{catalogAxes[axis].title}<select value={filters[axis]} onChange={event=>{setFilters({...filters,[axis]:event.target.value});setLimit(PAGE_SIZE);}}>
          <option value="">Любой вариант</option>{values.map(value=><option key={value} value={value}>{axisLabel(axis,value)}</option>)}
        </select></label>;
      })}
      <label>Ширина<select value={width} onChange={event=>{setWidth(event.target.value);setLimit(PAGE_SIZE);}}><option value="">Любая ширина</option>{[...new Set(models.flatMap(m=>m.widthCm===undefined ? [] : [m.widthCm]))].sort((a,b)=>a-b).map(value=><option key={value} value={value}>{value} см</option>)}</select></label>
    </div>
    {(query || brand || width || axes.some(axis=>filters[axis])) && <button className="btn" type="button" onClick={()=>{setQuery("");setBrand("");setWidth("");setFilters(noFilters);setLimit(PAGE_SIZE);}}>Сбросить фильтры</button>}
    <p role="status">Найдено моделей: {filtered.length} из {models.length}</p>
    {filtered.length ? <ul className="rh-results">{filtered.slice(0,limit).map(m => {
      const details = axes.flatMap(axis=>{const value=m[axis];return value ? [axisLabel(axis,value)] : [];});
      if(m.widthCm!==undefined) details.push(`${m.widthCm} см`);
      return <li key={modelKey(m)}>
        <strong>{m.brand} {m.model}</strong>{m.designation && <span>{m.designation}</span>}<span>{details.join(" · ") || "Характеристики не уточнены"}</span>
        {(m.region || m.market) && <small>{[m.region,m.market].filter(Boolean).join(" · ")}</small>}
        <a href={m.source} rel="noreferrer">{m.sourceArchiveId ? `Архив источника · запись № ${m.sourceArchiveId}` : "Источник модели"}</a>
        {m.manualPath && <Link href={m.manualPath}>Руководство ({m.manualLanguage==="ru" ? "русский" : "английский"})</Link>}
      </li>;
    })}</ul> : <p>Совпадений нет. Сверьте полный индекс на шильдике или измените фильтры.</p>}
    {limit<filtered.length && <button className="btn primary" type="button" onClick={()=>setLimit(limit+PAGE_SIZE)}>Показать ещё {Math.min(PAGE_SIZE,filtered.length-limit)}</button>}
  </div>;
}

export function RangeHoodDiagnosticSearch({items, base}: {items: readonly RangeHoodSymptom[]; base: string}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [limit, setLimit] = useState(12);
  const filtered = items.filter(s=>(!category || s.category === category) && matches(query,s.title,...s.signs,...(s.keywords ?? [])));
  return <div className="rh-tool">
    <div className="rh-controls">
      <label>Опишите симптом<input type="search" value={query} onChange={e=>{setQuery(e.target.value);setLimit(12);}} placeholder="Например, слабая тяга или свист"/></label>
      <label>Группа неисправностей<select value={category} onChange={e=>{setCategory(e.target.value);setLimit(12);}}><option value="">Все группы</option>{unique(items.map(s=>s.category)).map(name=><option key={name}>{name}</option>)}</select></label>
    </div>
    <p role="status">Найдено симптомов: {filtered.length} из {items.length}</p>
    {filtered.length ? <div className="compact-fault-grid">{filtered.slice(0,limit).map(s=><details className="compact-fault" key={s.id}><summary><strong>{s.title}</strong><span aria-hidden="true">＋</span></summary><div className="rh-symptom-preview"><p>{s.signs[0]}</p><p>{s.safeActions[0]}</p><Link href={`${base}${s.id}/`}>Безопасные проверки и диагностика →</Link></div></details>)}</div> : <p>Симптом не найден. Попробуйте более короткое описание.</p>}
    {limit<filtered.length && <button className="btn primary" type="button" onClick={()=>setLimit(limit+12)}>Показать ещё {Math.min(12,filtered.length-limit)}</button>}
  </div>;
}

export function RangeHoodErrorSearch({items, base, pageSize=PAGE_SIZE}: {items: readonly RangeHoodErrorCode[]; base: string; pageSize?: number}) {
  const [brand, setBrand] = useState("");
  const [query, setQuery] = useState("");
  const [model, setModel] = useState("");
  const [kind, setKind] = useState("");
  const [limit, setLimit] = useState(pageSize);
  const filtered = items.filter(e=>(!kind || e.kind===kind) && (!brand || e.brand === brand) && matches(model,e.applicability) && matches(query,e.brand,e.code,e.title,e.applicability,rangeHoodIndicatorKinds[e.kind],...(e.aliases ?? [])));
  if (!items.length) return <p>Подтверждённых записей пока нет. Сфотографируйте дисплей и сверьте код с руководством по полному индексу модели.</p>;
  return <div className="rh-tool">
    <div className="rh-controls">
      <label>Тип индикации<select value={kind} onChange={e=>{setKind(e.target.value);setLimit(pageSize);}}><option value="">Все сигналы</option>{unique(items.map(e=>e.kind)).map(id=><option key={id} value={id}>{rangeHoodIndicatorKinds[id as RangeHoodErrorCode["kind"]]}</option>)}</select></label>
      <label>Код или описание<input type="search" value={query} onChange={e=>{setQuery(e.target.value);setLimit(pageSize);}}/></label>
      <label>Производитель<select value={brand} onChange={e=>{setBrand(e.target.value);setModel("");setLimit(pageSize);}}><option value="">Все производители</option>{unique(items.map(x=>x.brand)).map(name=><option key={name}>{name}</option>)}</select></label>
      <label>Модель или серия<input type="search" value={model} onChange={e=>{setModel(e.target.value);setLimit(pageSize);}}/></label>
    </div>
    {(query||brand||model||kind)&&<button className="btn" type="button" onClick={()=>{setQuery("");setBrand("");setModel("");setKind("");setLimit(pageSize);}}>Сбросить фильтры</button>}<p role="status">Найдено сигналов: {filtered.length} из {items.length}</p>
    {filtered.length ? <ul className="rh-results">{filtered.slice(0,limit).map(e=><li key={e.id}><Link href={`${base}${e.id}/`}><strong>{e.brand} · {e.code}</strong></Link><span>{e.title}</span><small>{rangeHoodIndicatorKinds[e.kind]}</small><small>{e.applicability}</small></li>)}</ul> : <p>Совпадений нет. Сверьте написание кода и область его применимости.</p>}
    {limit < filtered.length && <button className="btn primary" type="button" onClick={()=>setLimit(limit+pageSize)}>Показать ещё {Math.min(pageSize,filtered.length-limit)}</button>}
  </div>;
}

const safetyCriticalSymptoms = new Set([
  "zapah-gari", "vybivaet-avtomat", "kapaet-voda", "peregrevaetsya-dvigatel",
  "dvigatel-gudit", "samoproizvolno-vklyuchaetsya", "tresk-ili-skrezhet", "vozduh-obratno",
]);

export function RangeHoodCalculator({models, symptoms}: {
  models: readonly Pick<RangeHoodModel,"brand"|"model"|"kind"|"controls"|"installation"|"ventilation">[];
  symptoms: readonly Pick<RangeHoodSymptom,"id"|"title"|"category">[];
}) {
  const [config, setConfig] = useState(noFilters);
  const [brand, setBrand] = useState("");
  const [model, setModel] = useState("");
  const [symptom, setSymptom] = useState("");
  const [work, setWork] = useState("");
  const [extra, setExtra] = useState("");
  const pool = models.filter(m=>axes.every(axis=>
    !m[axis] || axisMatches(axis,config[axis],m[axis])
  ));
  const modelOptions = pool.filter(m=>m.brand===brand);
  const selectedModel = modelOptions.find(m=>modelKey(m)===model);
  const effective = (axis: Axis) => config[axis] || selectedModel?.[axis] || "";
  const availableSymptoms = symptoms.filter(s=>
    (!/сенсор/i.test(s.title) || !effective("controls") || effective("controls")==="touch") &&
    (!/выдвижн/i.test(s.title) || !effective("kind") || ["telescopic","downdraft"].includes(effective("kind")))
  );
  const selectedSymptom = availableSymptoms.find(s=>s.id===symptom);
  const unsafe = !!selectedSymptom && safetyCriticalSymptoms.has(selectedSymptom.id);
  const works = rangeHoodWorks.filter(w=>
    (!unsafe || w.id==="diagnostics") &&
    (w.id!=="touch" || effective("controls")==="touch") &&
    (w.id!=="slide" || ["telescopic","downdraft"].includes(effective("kind"))) &&
    (w.id!=="remote" || /пульт|дистанционн|варочной панел/i.test(selectedSymptom?.title ?? ""))
  );
  const selectedWork = works.find(w=>w.id===work);
  const amount = !unsafe && selectedWork ? rangeHoodTariffs[selectedWork.id]?.labourByn : undefined;
  const summary = [
    brand, selectedModel?.model, ...axes.map(axis=>axisLabel(axis,effective(axis))),
    selectedSymptom?.title, selectedWork?.name, extra,
  ].filter(Boolean);
  function resetConfiguration() {
    setSymptom("");
    setWork("");
    setExtra("");
  }
  return <div className="rh-tool rh-calculator">
    <div className="rh-controls">
      {axes.map(axis=><label key={axis}>{catalogAxes[axis].title}<select value={config[axis]} onChange={event=>{
        setConfig({...config,[axis]:event.target.value});setBrand("");setModel("");resetConfiguration();
      }}><option value="">Не уточнено</option>{Object.entries(catalogAxes[axis].labels).map(([id,title])=><option key={id} value={id}>{title}</option>)}</select></label>)}
      <label>Производитель<select value={brand} onChange={event=>{setBrand(event.target.value);setModel("");resetConfiguration();}}><option value="">Марка не выбрана</option>{unique(pool.map(m=>m.brand)).map(name=><option key={name}>{name}</option>)}</select></label>
      <label>Модель<select value={model} disabled={!brand} onChange={event=>{setModel(event.target.value);resetConfiguration();}}><option value="">Модель не выбрана</option>{modelOptions.map(m=><option key={modelKey(m)} value={modelKey(m)}>{m.model}</option>)}</select></label>
      <label>Основной симптом<select value={symptom} onChange={event=>{setSymptom(event.target.value);setWork("");}}><option value="">Симптом не выбран</option>{availableSymptoms.map(s=><option key={s.id} value={s.id}>{s.title}</option>)}</select></label>
      <label>Направление диагностики<select value={work} onChange={event=>setWork(event.target.value)}><option value="">Определит мастер</option>{works.map(w=><option key={w.id} value={w.id}>{w.name}</option>)}</select></label>
      <label>Дополнительно к обращению<select value={extra} onChange={event=>setExtra(event.target.value)}><option value="">Без уточнений</option><option>Уточнить доступ к месту крепления</option><option>Согласовать подбор детали по шильдику</option></select></label>
    </div>
    <div className="rh-estimate" role="status">
      {unsafe && <p><strong>Прекратите эксплуатацию.</strong> Если это безопасно, отключите питание и не включайте прибор повторно до проверки. {symptom==="vozduh-obratno" && "При обратной тяге обратитесь в обслуживающую организацию."}</p>}
      <strong>{amount===undefined ? "Стоимость уточняется после диагностики" : `Работа от ${new Intl.NumberFormat("ru-BY").format(amount)} BYN`}</strong>
      {summary.length>0 && <p>{summary.join(" · ")}</p>}
      <p>Стоимость и возможность работ согласуются отдельно.</p>
    </div>
    <a className="btn primary" href={`tel:${phone}`}>Обсудить с мастером</a>
    {!unsafe&&<CopyServiceSummary category="Кухонная вытяжка" fields={summary}/>}
  </div>;
}
