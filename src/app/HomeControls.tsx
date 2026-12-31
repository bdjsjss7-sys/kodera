"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type FormEvent } from "react";
import styles from "./home.module.css";
import leadStyles from "./lead-intake.module.css";

type Category = { id: string; name: string };
type Brand = { name: string; asset: string; surface: string; categories: string[] };

export function HomeBrands({ brands, categories }: { brands: Brand[]; categories: Category[] }) {
  const [category, setCategory] = useState("");
  const [expanded, setExpanded] = useState(false);
  const filtered = brands.filter(brand => !category || brand.categories.includes(category));
  const visible = expanded ? filtered : filtered.slice(0, 12);

  return <>
    <div className={styles.brandControls}>
      <label>Категория техники
        <select value={category} onChange={event => { setCategory(event.target.value); setExpanded(false); }}>
          <option value="">Все категории</option>
          {categories.map(({ id, name }) => <option value={id} key={id}>{name}</option>)}
        </select>
      </label>
      <p role="status">Логотипов в выбранной категории: {filtered.length}</p>
    </div>
    {visible.length > 0 ? <ul className={styles.brandGrid} id="home-brand-results">
      {visible.map(({ name, asset, surface }) => <li key={asset} className={surface === "dark" ? styles.brandDark : surface === "mid" ? styles.brandMid : undefined}>
        <Image src={asset} alt={name} width={120} height={44} unoptimized />
      </li>)}
    </ul> : <p>Для этой категории пока нет проверенных локальных логотипов.</p>}
    {filtered.length > 12 && <button className={styles.brandToggle} type="button" aria-controls="home-brand-results" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
      {expanded ? "Свернуть" : `Показать все ${filtered.length}`}
    </button>}
  </>;
}

type LeadAvailability = { privacyURL: string; consentVersion: string };
const leadAPI = "/api/leads/";
const unavailable = "Приём обращения не подтверждён. Можно повторить отправку или позвонить.";

export function CallPreparation({ categories, telephone, selection }: { categories: Category[]; telephone: string; selection?: string }) {
  const [settings, setSettings] = useState<LeadAvailability | null>(null);
  const [prepared, setPrepared] = useState<{text:string; selection?:string} | null>(null);
  const note = prepared?.selection===selection ? prepared?.text ?? "" : "";
  const [status, setStatus] = useState("");
  const [statusSelection,setStatusSelection] = useState(selection);
  const [previousSelection,setPreviousSelection] = useState(selection);
  if(previousSelection!==selection){setPreviousSelection(selection);setPrepared(null);if(!settings)setStatus("");}
  const [sending, setSending] = useState(false);
  const pending = useRef(false);
  const submission = useRef<{ id: string; payload: string } | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    fetch(leadAPI, { cache: "no-store", signal: controller.signal })
      .then(response => response.ok ? response.json() : null)
      .then(data => {
        if (data?.available && typeof data.privacyURL === "string" && typeof data.consentVersion === "string") {
          setSettings({ privacyURL: data.privacyURL, consentVersion: data.consentVersion });
        }
      })
      .catch(() => undefined);
    return () => controller.abort();
  }, []);

  async function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending.current) return;
    const form = event.currentTarget;
    setStatusSelection(selection);
    setPrepared(null);
    const data = new FormData(form);
    const appliance = String(data.get("appliance") ?? "");
    const category = categories.find(item => item.id === appliance);
    const brand = String(data.get("brand") ?? "").trim();
    const model = String(data.get("model") ?? "").trim();
    const issue = [selection, String(data.get("issue") ?? "").trim()].filter(Boolean).join("\n");
    const phone = String(data.get("phone") ?? "").trim();

    if (!settings) {
      const fields = [[selection === undefined ? "Техника" : "Услуга", category?.name], ["Производитель", brand], ["Модель", model], ["Неисправность", issue], ["Номер для связи", phone]];
      setPrepared({text:fields.flatMap(([label, value]) => value ? [`${label}: ${value}`] : []).join("\n"),selection});
      setStatus("");
      return;
    }

    const record = {
      city: "grodno", appliance, brand, model, issue, phone,
      consent: data.get("consent") === "on", consentVersion: settings.consentVersion,
      website: data.get("website") ?? "",
    };
    const payload = JSON.stringify(record);
    try {
      if (submission.current?.payload !== payload) submission.current = { id: crypto.randomUUID(), payload };
      const { id } = submission.current;
      pending.current = true;
      setSending(true);
      setStatus("");
      const response = await fetch(leadAPI, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...record, id }),
        signal: AbortSignal.timeout(11000),
      });
      const result = await response.json();
      if (response.status === 202 && result.accepted === true && result.id === id) {
        setStatus(`Заявка принята. Номер ${id}.`);
        form.reset();
        submission.current = null;
        window.dispatchEvent(new Event("codera:lead-accepted"));
      } else if (response.status === 400) {
        setStatus("Проверьте поля и укажите контактный номер Беларуси.");
      } else if (response.status === 429) {
        setStatus("Слишком много попыток. Попробуйте позже или позвоните.");
      } else {
        setStatus(unavailable);
      }
    } catch {
      setStatus(unavailable);
    } finally {
      pending.current = false;
      setSending(false);
    }
  }

  return <form method="dialog" className={styles.contactForm} onSubmit={prepare} onChange={()=>{setPrepared(null);if(!sending)setStatus("");}} aria-busy={sending}>
    <p>{settings
      ? "Оставьте контактный номер и кратко опишите неисправность. Обращение поступит оператору сервиса."
      : "Подготовьте данные для разговора. Поля остаются в браузере. Связь с мастером — по телефону."}</p>
    {selection && <p>{selection}</p>}<div className={styles.formFields}>
      <label>Город<select name="city" disabled={sending} defaultValue="grodno"><option value="grodno">Гродно</option></select></label>
      <label>{selection === undefined ? "Тип техники" : "Услуга"}<select name="appliance" disabled={sending} required defaultValue={selection === undefined ? "" : categories[0].id}><option value="" disabled>Выберите технику</option>{categories.map(({id, name}) => <option key={id} value={id}>{name}</option>)}</select></label>
      <label>Производитель<input name="brand" disabled={sending} maxLength={70} /></label>
      <label>Модель<input name="model" disabled={sending} maxLength={80} /></label>
      <label>Ваш телефон<input name="phone" disabled={sending} type="tel" autoComplete="tel" maxLength={30} required={Boolean(settings)} /></label>
      <label>Что случилось<textarea name="issue" disabled={sending} maxLength={Math.max(0,500 - (selection ? selection.length + 1 : 0))} required={!selection} rows={3} /></label>
    </div>
    {settings && <>
      <input name="website" type="text" tabIndex={-1} autoComplete="off" hidden aria-hidden="true" />
      <div className={leadStyles.notice}><label><input name="consent" disabled={sending} type="checkbox" required /> Согласен на обработку контактных данных для ответа на обращение.</label><a href={settings.privacyURL}>Политика конфиденциальности</a></div>
    </>}
    <div className={styles.formActions}><button type="submit" disabled={sending}>{sending ? "Отправляем…" : settings ? "Отправить заявку" : "Подготовить описание"}</button><a href={telephone}>Позвонить</a></div>
    {!settings && note && <div className={styles.prepared}>
      <label>Описание для разговора<textarea readOnly rows={5} value={note} /></label>
      <button type="button" onClick={async () => {
        try { await navigator.clipboard.writeText(note); setStatus("Описание скопировано."); }
        catch { setStatus("Выделите описание и скопируйте вручную."); }
      }}>Скопировать описание</button>
    </div>}
    <p role="status">{settings||statusSelection===selection?status:""}</p>
  </form>;
}
