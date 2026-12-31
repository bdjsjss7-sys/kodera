"use client";
import { useState, type ReactNode } from "react";
import Image from "next/image";
import {matchesSearch} from "@/lib/interactive-search";
import { CallPreparation } from "@/app/HomeControls";
import { phone, phoneDisplay } from "@/lib/catalog";
import { rates, urgentTradeSymptoms, type Trade } from "@/lib/trades/types";
import h from "@/app/home.module.css";
import s from "./remaining-service.module.css";
import t from "./trade.module.css";

export function TradeTools({
  trade,
  children,
}: {
  trade: Trade;
  children: ReactNode;
}) {
  const [search, setSearch] = useState("");
  const [group, setGroup] = useState(-1);
  const [job, setJob] = useState("");
  const [count, setCount] = useState(1);
  const [symptom, setSymptom] = useState("");
  const rate = rates[trade.slug][job];
  const matches = trade.faults.filter(([, name]) => matchesSearch(search,name));
  function pick(index: number, issue = "", work = "") {
    setGroup(index);
    setJob(work);
    setSymptom(issue);
    setCount(1);
  }
  const plumbing = trade.slug === "uslugi-santehnika";
  const selection = [
    symptom,
    job ? job + " × " + count : trade.groups[group]?.[0],
  ]
    .filter(Boolean)
    .join(" · ");
  const section = s.wrap + " " + s.section;
  return (
    <>
      <section id="diagnosis" className={section + " " + t.split}>
        <div>
          <h2>
            {plumbing ? "Диагностика сантехники" : "Поиск неисправности в сети"}
          </h2>
          <p className={t.warning}>{trade.safety}</p>
          <label className={t.field}>
            Поиск по {trade.faults.length} симптомам
            <input
              type="search"
              value={search}
              placeholder={plumbing ? "Капает" : "Греется розетка"}
              onChange={(e) => setSearch(e.target.value)}
            />
          </label>
          <p role="status">Найдено: {matches.length} из {trade.faults.length}</p>
          {search && matches.length>0 && <button type="button" onClick={()=>setSearch("")}>Очистить поиск</button>}
        </div>
        <div className={s.faq + " " + t.list}>
          {matches.map(([index, name, cause, test, work, cost]) => (
            <details key={name} name="fault">
              <summary>{name}</summary>
              {urgentTradeSymptoms[trade.slug][name] ? <div data-urgent="true"><p className={t.warning}>{urgentTradeSymptoms[trade.slug][name]}</p><a href="#trade-emergency">Безопасные дальнейшие действия ↑</a></div> : <><dl>
                {[
                  ["Возможная причина", cause],
                  ["Как проверит мастер", test],
                  ["Вариант ремонта", work],
                  ["Что влияет на цену", cost],
                ].map(([key, value]) => (
                  <div key={key}>
                    <dt>{key}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
              <a
                className={s.primary}
                href="#estimate"
                onClick={() => pick(index, name)}
              >
                Подобрать работы ↓
              </a></>}
            </details>
          ))}
          {!matches.length && (
            <p>
              Совпадений нет.{" "}
              <button onClick={() => setSearch("")}>
                Показать все симптомы
              </button>{" "}
              или <a href="#contact">описать свой случай</a>.
            </p>
          )}
        </div>
      </section>
      <section className={s.brandBand} id="jobs">
        <div className={section}>
          <h2>
            {plumbing
              ? "Сантехника и разводка труб"
              : "Оборудование и электромонтаж"}
          </h2>
          <p>Раскройте список под фотографией и выберите работу для расчёта.</p>
          <div className={t.grid}>
            {trade.groups.map(([name, alt, tip, ...jobs], i) => (
              <article key={name}>
                <div className={s.equipmentPhoto}>
                  <Image
                    fill
                    sizes="(max-width:560px) 92vw,(max-width:950px) 44vw,310px"
                    src={"/trades/" + trade.slug + "/" + i + ".webp"}
                    alt={alt}
                  />
                </div>
                <h3>{name}</h3>
                <p>{tip}</p>
                <details>
                  <summary>Виды работ · {jobs.length}</summary>
                  {jobs.map((item) => (
                    <a
                      href="#estimate"
                      key={item}
                      onClick={() => pick(i, "", item)}
                    >
                      {item} ↘
                    </a>
                  ))}
                </details>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section id="estimate" className={section + " " + t.split}>
        <div>
          <h2>
            {plumbing
              ? "Расчёт сантехнических работ"
              : "Стоимость работ электрика"}
          </h2>
          <p>
            Расчёт за работу в BYN. Материалы, демонтаж и восстановление отделки
            уточняйте отдельно.
          </p>
          {symptom && <p className={t.warning}>{symptom}</p>}
        </div>
        <div className={t.box}>
          <label className={t.field}>
            Оборудование
            <select
              value={group}
              onChange={(e) => pick(Number(e.target.value))}
            >
              <option value={-1}>Выберите группу</option>
              {trade.groups.map(([name], i) => (
                <option key={name} value={i}>
                  {name}
                </option>
              ))}
            </select>
          </label>
          <label className={t.field}>
            Работа
            <select
              value={job}
              disabled={group < 0}
              onChange={(e) => {setJob(e.target.value);setCount(1);setSymptom("");}}
            >
              <option value="">Нужна консультация</option>
              {trade.groups[group]?.slice(3).map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </label>
          <label className={t.field}>
            Количество
            <select
              disabled={!job}
              value={count}
              onChange={(e) => setCount(Number(e.target.value))}
            >
              {Array.from({ length: 20 }, (_, i) => (
                <option key={i}>{i + 1}</option>
              ))}
            </select>
          </label>
          {job && <p>{selection}</p>}
          <output>
            {rate === undefined
              ? "Цена по согласованию с мастером"
              : (rate * count).toFixed(2) + " BYN"}
          </output>
          <a className={s.primary} href="#contact">
            Перейти к заявке ↓
          </a>
        </div>
      </section>
      {children}
      <div className={h.page}>
        <section id="contact" className={h.contact}>
          <div className={h.shell}>
            <div>
              <h2>Свяжитесь с мастером</h2>
              <p>
                Гродно. Уточните возможность выезда, условия диагностики и время
                обращения по телефону.
              </p>
              <a href={"tel:" + phone}>{phoneDisplay}</a>
            </div>
            <CallPreparation
              selection={selection}
              categories={[{ id: trade.slug, name: trade.title }]}
              telephone={"tel:" + phone}
            />
          </div>
        </section>
      </div>
    </>
  );
}
