"use client";
import { useState } from "react";
import Link from "next/link";
import { Search, ArrowUpRight, AlertTriangle } from "lucide-react";
import { gasFaults, gasFaultPath } from "@/lib/gas-range";

const guidance: Record<string, string> = {
  ignition: "Не повторяйте попытки розжига. Электроподжиг относится к электрической части, но до оценки причины не разбирайте плиту.",
  flame: "Прекратите пользоваться этой конфоркой. Не удерживайте ручку и не обходите газ-контроль. Обратитесь в уполномоченную газовую организацию.",
  uneven: "Не продолжайте пользоваться плитой до оценки горения уполномоченным специалистом.",
  oven: "Не повторяйте розжиг. Газовую духовку и её соединения должен проверять уполномоченный исполнитель.",
  temperature: "Прекратите пользоваться духовкой до оценки неисправности.",
  spark: "Не разбирайте плиту. Если одновременно чувствуется газ, не прикасайтесь к электровыключателям и выйдите в безопасное место.",
  knob: "Не прикладывайте усилие и не смазывайте газовый кран. Обратитесь в уполномоченную организацию.",
  smell: "Немедленно покиньте опасную зону. Не включайте и не выключайте электроприборы, не зажигайте огонь. Из безопасного места звоните 104 или 112.",
  door: "Не используйте духовку, если дверца не закрывается или повреждено стекло.",
  electric: "Не вскрывайте подключённую плиту. Возможность проверки электрической части уточните по модели.",
  light: "Не разбирайте прибор. Перед обращением запишите полную модель.",
  timer: "Запишите отображаемое сообщение. Не вскрывайте электронный блок.",
};

export function GasRangeTools() {
  const [q, setQ] = useState("");
  const [all, setAll] = useState(false);
  const [type, setType] = useState("");
  const [symptom, setSymptom] = useState("");
  const norm = (value: string) => value.toLocaleLowerCase("ru-BY").replace(/ё/g, "е");
  const aliases: Record<string, string> = {
    ignition: "нет искры не зажигается электроподжиг",
    flame: "тухнет не держит",
    oven: "не греет духовка",
    smell: "утечка пахнет газом опасно",
    spark: "трещит щелкает искра электричество",
  };
  const terms = norm(q.trim()).split(/\s+/).filter(Boolean);
  const rows = gasFaults.filter((fault) => terms.every((term) =>
    norm(fault.join(" ") + " " + (aliases[fault[0]] || "")).includes(term)));
  const selected = gasFaults.find((fault) => fault[0] === symptom);
  const urgent = symptom === "smell" || symptom === "flame" || symptom === "uneven" || symptom === "oven" || symptom === "knob" || symptom === "temperature";
  return <>
    <section id="diagnostics" className="oven-section oven-diagnostic-panel">
      <span className="oven-kicker">ИНТЕРАКТИВНАЯ ДИАГНОСТИКА</span>
      <h2>Выберите симптом плиты</h2>
      <p>Описания помогают подготовить обращение. Они не подтверждают неисправность или возможность ремонта.</p>
      <label className="oven-label">Поиск по симптомам<div className="oven-search-box"><Search size={20}/><input type="search" value={q} onChange={(event) => setQ(event.target.value)} placeholder="Например, конфорка гаснет"/></div></label>
      <p role="status">Найдено: {rows.length}</p>
      <div className="oven-fault-grid">{(all || q ? rows : rows.slice(0, 6)).map(([id, title, description]) => <Link key={id} href={gasFaultPath(id)} className={id === "smell" ? "gas-fault-danger" : undefined}>
        <strong>{title}</strong><p>{description}</p><span>Безопасные действия и сведения о симптоме <ArrowUpRight size={15}/></span>
      </Link>)}</div>
      {!rows.length && <div className="gas-empty"><p>Совпадений нет. Попробуйте другое слово или очистите запрос.</p><button className="oven-show-all" onClick={() => setQ("")}>Очистить поиск</button></div>}
      {!q && rows.length > 6 && <button className="oven-show-all" onClick={() => setAll(!all)} aria-expanded={all}>{all ? "Свернуть" : `Все симптомы (${rows.length})`}</button>}
    </section>
    <section id="prices" className="oven-section hob-prices">
      <span className="oven-kicker">ВОЗМОЖНОСТЬ И СТОИМОСТЬ</span><h2>Уточнение до выезда</h2>
      <p>Тарифы не опубликованы. По типу плиты и симптому можно определить, к кому обращаться. Стоимость и доступность обслуживания подтвердите до согласования работ.</p>
      <div className="hob-calc"><div className="hob-calc-fields">
        <label className="oven-label">Тип плиты<select value={type} onChange={(event) => setType(event.target.value)}><option value="">Выберите тип</option><option value="gas">Газовая плита с газовой духовкой</option><option value="mixed">Газовая плита с электрической духовкой</option></select></label>
        <label className="oven-label">Неисправность<select value={symptom} onChange={(event) => setSymptom(event.target.value)}><option value="">Выберите симптом</option>{gasFaults.map(([id, title]) => <option key={id} value={id}>{title}</option>)}</select></label>
      </div><div className={`hob-calc-result${urgent ? " gas-result-danger" : ""}`} aria-live="polite">
        {urgent ? <><AlertTriangle/><h3>{symptom === "smell" ? "Аварийная ситуация" : "Сначала безопасность"}</h3><p>{guidance[symptom]}</p>{symptom === "smell" && <p>Наберите 104 или 112 с телефона в безопасном месте.</p>}</> : <><h3>{selected ? (type ? "Стоимость по согласованию" : "Выберите тип плиты") : "Выберите тип плиты и симптом"}</h3><p>{selected ? guidance[symptom] : "Для неисправностей газовой части нужна уполномоченная газовая организация. Возможность обслуживания электрических компонентов уточняется отдельно."}</p>{selected && symptom !== "smell" && <Link href={gasFaultPath(symptom)} className="btn outline">Открыть рекомендации</Link>}</>}
      </div></div>
    </section>
  </>;
}
