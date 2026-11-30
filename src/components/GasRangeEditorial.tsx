import Link from "next/link";
import { ArrowRight, BookOpen, ClipboardCheck, Flame, ShieldCheck, Wrench, Zap } from "lucide-react";
import { gasFaultPath, gasGuidePath, gasManualPath, gasWorkBoundary } from "@/lib/gas-range";

type Photo = { name: string; alt: string; width?: number; height?: number };

export function GasPhoto({ name, alt, width = 768, height = 512 }: Photo) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={`/gas-range/${name}.webp`} alt={alt} width={width} height={height} loading="lazy" decoding="async" />;
}

export function GasConditions() {
  const conditions = [
    { icon: ShieldCheck, title: "Газовая часть", text: "Горелки, газ-контроль, арматуру и соединения проверяет уполномоченная организация." },
    { icon: Zap, title: "Электрическая духовка", text: "Возможность диагностики уточняем по модели и доступу. Работы допустимы только без вмешательства в газовую часть." },
    { icon: ClipboardCheck, title: "Смета до работ", text: "Объём работ и комплектующие определяют после диагностики. В согласованной смете отдельно учитываются работа, детали и выезд." },
  ];
  return (
    <section className="gas-section gas-conditions" id="conditions">
      <div className="gas-section-header">
        <h2>Какое обслуживание можно согласовать в Гродно</h2>
        <p>Способ обращения зависит от того, где возникла неисправность. При запахе газа сразу обращайтесь в аварийную службу.</p>
      </div>
      <div className="gas-conditions-grid">
        {conditions.map(({ icon: Icon, title, text }) => (
          <article key={title}><Icon size={24} aria-hidden="true" /><div><h3>{title}</h3><p>{text}</p></div></article>
        ))}
      </div>
    </section>
  );
}

export function GasTypes() {
  return (
    <section className="gas-section" id="types">
      <div className="gas-section-header">
        <h2>Газовая плита или комбинированная?</h2>
        <p>Обе модели могут выглядеть одинаково снаружи. Для диагностики важно, чем нагревается духовка. Это указано в паспорте плиты.</p>
      </div>
      <div className="gas-type-grid">
        <article className="gas-card">
          <div className="gas-type-media"><GasPhoto name="gas-cooker" alt="Отдельно стоящая плита с газовыми конфорками и духовкой" /></div>
          <div className="gas-type-copy">
            <h3><Flame size={21} aria-hidden="true" /> Газовая плита</h3>
            <p>Газ подаётся и к конфоркам, и к духовке. Если духовка не зажигается, гаснет или появился необычный цвет пламени, эксплуатацию прекращают до проверки.</p>
            <Link href={gasFaultPath("oven")}>Симптомы газовой духовки <ArrowRight size={16} aria-hidden="true" /></Link>
          </div>
        </article>
        <article className="gas-card">
          <div className="gas-type-media"><GasPhoto name="combined-cooker" alt="Комбинированная плита с газовыми конфорками и электрической духовкой" /></div>
          <div className="gas-type-copy">
            <h3><Zap size={21} aria-hidden="true" /> Комбинированная плита</h3>
            <p>Конфорки работают на газе, духовка нагревается электрическими элементами. Отдельно уточняют, не греют ли все режимы или неисправность проявляется в одном режиме.</p>
            <Link href={gasFaultPath("electric")}>Не греет электрическая духовка <ArrowRight size={16} aria-hidden="true" /></Link>
          </div>
        </article>
      </div>
      <p className="gas-media-caption">Иллюстрации показывают типы плит без привязки к марке и модели.</p>
    </section>
  );
}

const symptoms = [
  { id: "ignition", title: "Конфорка не зажигается", text: "Пропали привычные щелчки или розжиг не срабатывает. Прекратите попытки включения и опишите наблюдение специалисту.", name: "controls", alt: "Внешняя панель управления отдельно стоящей плитой" },
  { id: "electric", title: "Электрическая духовка не греет", text: "Запомните выбранный режим и симптомы. Если сработала электрическая защита, не включайте прибор повторно.", name: "electric-oven", alt: "Камера электрической духовки комбинированной плиты с конвекцией" },
  { id: "glass", title: "Повреждена дверца духовки", text: "При трещине в стекле, перекосе или неплотном закрытии не пользуйтесь духовкой до проверки.", name: "symptom", alt: "Внешнее стекло дверцы духовки с видимым повреждением" },
] as const;

export function GasSymptoms() {
  return (
    <section className="gas-editorial" id="symptoms">
      <div className="gas-wrap">
        <div className="gas-section-header">
          <h2>Что можно понять по симптомам</h2>
          <p>Один признак может иметь несколько причин. Выберите то, что наблюдаете, и проверьте безопасный порядок действий.</p>
        </div>
        <div className="gas-media-grid">
          {symptoms.map(({ id, title, text, name, alt }) => (
            <article key={id} className="gas-media-card">
              <GasPhoto name={name} alt={alt} />
              <div className="gas-media-caption"><h3>{title}</h3><p>{text}</p>
                <Link href={gasFaultPath(id)}>Что делать <ArrowRight size={16} aria-hidden="true" /></Link>
              </div>
            </article>
          ))}
        </div>
        <p className="gas-media-caption">Иллюстрации внешних признаков и узлов. Конструкция конкретной плиты может отличаться.</p>
        <Link className="gas-guide-link" href={gasGuidePath}>Справочник всех симптомов <ArrowRight size={18} aria-hidden="true" /></Link>
      </div>
    </section>
  );
}

export function GasManuals({ modelCount, manualCount, brand }: { modelCount: number; manualCount: number; brand?: string }) {
  return (
    <section className="gas-section gas-manual-promo" id="manuals">
      <BookOpen size={29} aria-hidden="true" />
      <div>
        <h2>Инструкции по точному индексу</h2>
        <p>{brand ? `Для ${brand} в каталоге:` : "В разделе библиотеки:"} <strong>{modelCount}</strong> моделей и <strong>{manualCount}</strong> подтверждённых руководств.
          {" "}Сверяйте марку, индекс и суффикс. У разных исполнений одной серии могут отличаться режимы и комплектующие.</p>
        <p>Карточка указывает источник модели и статус документа. Если руководство отсутствует, используйте индекс для поиска на сайте производителя.</p>
      </div>
      <Link className="btn primary" href={gasManualPath}>Открыть библиотеку <ArrowRight size={17} aria-hidden="true" /></Link>
    </section>
  );
}

const steps = [
  ["Подготовьте данные", "Сообщите полный индекс, тип духовки и симптом. Табличку ищите только если она видна без перемещения плиты. Подойдут паспорт и гарантийный талон."],
  ["Уточните объём диагностики", "Мастер сверит модель и обстоятельства сбоя. Границу между газовой и электрической частью определяют до работ."],
  ["Согласуйте детали и смету", "После диагностики сверяют совместимость деталей по индексу и исполнению плиты. Стоимость и условия согласуют до выполнения работ."],
] as const;

export function GasService() {
  return (
    <section className="gas-section gas-workflow" id="service">
      <div className="gas-section-header"><h2>От обращения до согласования работ</h2>
        <p>Для обращения в Гродно достаточно описать неисправность и марку. Когда известен точный индекс, проще оценить доступ к электрической части и подобрать детали.</p>
      </div>
      <div className="gas-media-split">
        <figure>
          <GasPhoto name="service" alt="Специалист осматривает внешние органы управления электрической духовки" />
          <figcaption className="gas-media-caption">Иллюстрация визуального осмотра электрической духовки.</figcaption>
        </figure>
        <ol className="gas-steps">{steps.map(([name, text]) => <li key={name}><h3>{name}</h3><p>{text}</p></li>)}</ol>
      </div>
      <p className="gas-lead"><Wrench size={20} aria-hidden="true" /> {gasWorkBoundary} Если для доступа требуется отсоединить плиту, порядок работ согласуется с уполномоченной организацией.</p>
    </section>
  );
}

const care = [
  ["Сохраните индекс и инструкцию", "Запишите полную маркировку из документов. По ней легче отличить исполнение плиты и подобрать руководство или совместимые детали."],
  ["Учитывайте тип духовки", "При обращении укажите, где проявляется проблема: в конфорке, электрической духовке, дверце или управлении. Не воспроизводите неисправность ради проверки."],
  ["Следите за изменениями", "Прекратите пользоваться прибором при необычном пламени, копоти, повреждении стекла или срабатывании защиты. При запахе газа покиньте опасную зону и вызовите 104 или 112 из безопасного места."],
] as const;

export function GasCare() {
  return (
    <section className="gas-section gas-care" id="care">
      <h2>Что важно при эксплуатации</h2>
      <dl>{care.map(([title, detail]) => <div key={title}><dt>{title}</dt><dd>{detail}</dd></div>)}</dl>
    </section>
  );
}

const related = [
  ["/grodno/remont-varochnyh-paneley/gazovye/", "Газовые варочные панели", "Отдельные встраиваемые панели без духовки."],
  ["/grodno/remont-elektroplit/", "Электрические плиты", "Отдельно стоящие плиты без газовых конфорок."],
  ["/grodno/remont-duhovyh-shkafov/", "Духовые шкафы", "Самостоятельные встраиваемые духовки."],
] as const;

export function GasRelated() {
  return (
    <section className="gas-section" id="related">
      <h2>Связанные услуги по кухонной технике</h2>
      <div className="gas-related-grid">
        {related.map(([href, title, detail]) => (
          <Link href={href} key={href}><span><strong>{title}</strong><small>{detail}</small></span><ArrowRight size={19} aria-hidden="true" /></Link>
        ))}
      </div>
    </section>
  );
}
