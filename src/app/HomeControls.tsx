"use client";

import Image from "next/image";
import { useState, type FormEvent } from "react";
import styles from "./home.module.css";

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

export function CallPreparation({ categories, telephone }: { categories: Category[]; telephone: string }) {
  const [note, setNote] = useState("");
  const [status, setStatus] = useState("");

  function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const fields = [["Техника", "appliance"], ["Производитель", "brand"], ["Модель", "model"], ["Неисправность", "issue"], ["Номер для связи", "phone"]];
    setNote(fields.flatMap(([label, key]) => {
      const value = String(data.get(key) ?? "").trim();
      return value ? [`${label}: ${value}`] : [];
    }).join("\n"));
    setStatus("");
  }

  return <form method="dialog" className={styles.contactForm} onSubmit={prepare}>
    <p>Подготовьте данные для разговора. Поля остаются в браузере. Связь с мастером — по телефону.</p>
    <div className={styles.formFields}>
      <label>Тип техники<select name="appliance" required defaultValue=""><option value="" disabled>Выберите технику</option>{categories.map(({id, name}) => <option key={id}>{name}</option>)}</select></label>
      <label>Производитель<input name="brand" maxLength={70} /></label>
      <label>Модель<input name="model" maxLength={80} /></label>
      <label>Ваш телефон<input name="phone" type="tel" autoComplete="tel" maxLength={30} /></label>
      <label>Что случилось<textarea name="issue" maxLength={500} required rows={3} /></label>
    </div>
    <div className={styles.formActions}><button type="submit">Подготовить описание</button><a href={telephone}>Позвонить</a></div>
    {note && <div className={styles.prepared}>
      <label>Описание для разговора<textarea readOnly rows={5} value={note} /></label>
      <button type="button" onClick={async () => {
        try { await navigator.clipboard.writeText(note); setStatus("Описание скопировано."); }
        catch { setStatus("Выделите описание и скопируйте вручную."); }
      }}>Скопировать описание</button>
    </div>}
    <p role="status">{status}</p>
  </form>;
}
