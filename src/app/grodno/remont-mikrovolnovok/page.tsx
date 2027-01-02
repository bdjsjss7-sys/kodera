import { ServiceArticlePhoto } from "@/components/ServiceArticlePhoto";
import { ServiceGuidePhoto } from "@/components/ServiceGuidePhoto";
import {KitchenExpertGuide} from "@/components/KitchenExpertGuide";
import {microwaveExpertScenarios} from "@/lib/expert-content/microwave-guide";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Phone, Microwave, Plug, Flame, Timer, Radio, DoorClosed } from "lucide-react";
import { phone, phoneDisplay } from "@/lib/catalog";
import { journalCareB } from "@/lib/expert-content/journal-care-b";
import { articlePath } from "@/lib/articles";
import { microwaveArticles } from "@/lib/microwave-articles";
import { microwaveModels } from "@/lib/microwave-catalog";
import { microwaveSymptoms } from "@/lib/microwave-diagnostics";
import { microwaveErrorCodes, microwaveErrorCodeReference } from "@/lib/microwave-error-codes";
import { microwavePath, microwaveGuide, microwaveManuals, microwaveTypes, microwaveWorks, microwaveFaq } from "@/lib/microwave-content";
import { homeCrumb, microwaveCrumb, microwaveMetadata, microwaveBrands, microwaveBrandPath, microwaveFaultPath, microwaveFaultBase, microwaveTypePath } from "@/lib/microwave-routes";
import { microwaveModelsWithManualPaths } from "@/lib/microwave-library";
import { MicrowaveHeader, MicrowaveHero, MicrowaveBrands } from "@/components/MicrowaveHero";
import { MicrowaveFooter, MicrowaveSchema } from "@/components/MicrowaveShell";
import { MicrowaveLibraryStats } from "@/components/MicrowaveLibraryStats";
import { MicrowaveCalculator, MicrowaveCatalog, MicrowaveDiagnosticSearch, MicrowaveErrorSearch } from "@/components/MicrowaveTools";

export const metadata = microwaveMetadata(
  "Ремонт микроволновых печей в Гродно",
  "Ремонт микроволновок и СВЧ-печей в Гродно. Диагностика по симптомам, согласование стоимости, проверенные инструкции и коды ошибок.",
  microwavePath,
);

const problemCards = [
  { icon: Plug, id: "ne-vklyuchaetsya", text: "На панели нет индикации, прибор не реагирует." },
  { icon: Radio, id: "ne-nagrevaet", text: "Цикл начинается, но пища остаётся холодной." },
  { icon: Flame, id: "iskrit", text: "При искрении остановите цикл и прекратите эксплуатацию." },
  { icon: Timer, id: "otklyuchaetsya-vo-vremya-raboty", text: "Печь не заканчивает программу." },
  { icon: DoorClosed, id: "ne-zakryvaetsya-dvertsa", text: "Дверца неплотно прилегает или не фиксируется." },
  { icon: Microwave, id: "ne-rabotayut-knopki", text: "Печь не отвечает на команды с панели." },
];

const designExamples = [
  ["mechanical","Механическое управление","Положение таймера и регулятора мощности помогает описать симптом."],
  ["electronic","Электронное управление","Сфотографируйте дисплей и отметьте, на какие кнопки печь реагирует."],
  ["touch","Сенсорное управление","Проверьте по инструкции, включена ли блокировка панели."],
  ["compact","Компактная печь","Важно соблюдать указанные в инструкции вентиляционные зазоры."],
  ["full-size","Полноразмерная печь","При обращении укажите габариты, расположение и доступ к розетке."],
] as const;

function Heading({title,children}: {title:string;children?:React.ReactNode}) {
  return <div className="section-heading mw-heading"><h2>{title}</h2>{children && <p>{children}</p>}</div>;
}

export default function MicrowavePage() {
  const models = microwaveModelsWithManualPaths(microwaveModels);

  const brands = microwaveBrands.map(name=>({name,href:microwaveBrandPath(name)}));
  return <div className="coffee-page microwave-page">
    <MicrowaveSchema crumbs={[homeCrumb,microwaveCrumb]}/>
    <MicrowaveHeader/>
    <main>
      <MicrowaveHero/>
      <MicrowaveBrands brands={brands}/>
      <section id="problems" className="section container issues-section">
        <Heading title="Что случилось с микроволновкой?">Выберите наблюдаемый признак. Один симптом может иметь несколько причин.</Heading>
        <div className="problem-grid">{problemCards.map(({icon:Icon,id,text})=>{const entry=microwaveSymptoms.find(item=>item.id===id); if(!entry) return null;return <Link href={microwaveFaultPath(id)} className="problem-card" key={id}><span className="issue-icon"><Icon size={24}/></span><strong>{entry.title}</strong><small>{text}</small><ArrowRight size={17} aria-hidden="true"/></Link>;})}</div>
      </section>
      <section id="diagnostics" className="section diagnostics-section mw-band mw-dark"><div className="container">
        <Heading title="Диагностика по симптомам">Найдите признак и посмотрите, что можно проверить без разборки. При искрении, дыме, запахе гари, повреждении дверцы или самопроизвольном запуске прекратите эксплуатацию.</Heading>
        <MicrowaveDiagnosticSearch items={microwaveSymptoms} base={microwaveFaultBase}/>
      </div></section>
      <div className="container"><KitchenExpertGuide title="Как различить сбои нагрева, управления и дверцы СВЧ" scenarios={microwaveExpertScenarios} manuals={microwaveManuals} safetyText="Не вскрывайте СВЧ-печь: опасное напряжение может сохраняться после отключения. Если дверца повреждена или печь работает с открытой дверью, не используйте её."/></div>
      <section id="types" className="section container">
        <Heading title="Типы микроволновых печей">Способ установки, режимы нагрева и управление помогают уточнить, какой узел проверять.</Heading>
        <div className="mw-cards mw-type-cards">{microwaveTypes.map(type=><article className="mw-card" key={type.id} id={`types-${type.id}`}>
          <Image unoptimized src={`/microwaves/${type.id}.webp`} width={512} height={512} alt={type.title}/>
          <h3><Link href={microwaveTypePath(type.id)}>{type.title}</Link></h3><p>{type.description}</p>
        </article>)}</div>
        <div className="mw-cards mw-system-cards">{designExamples.map(([id,title,description])=><article className="mw-card" key={id}><Image unoptimized src={`/microwaves/${id}.webp`} width={512} height={512} alt={title}/><h3>{title}</h3><p>{description}</p></article>)}</div>
      </section>
      <section id="works" className="section mw-band mw-dark"><div className="container">
        <Heading title="Какие узлы проверяют при ремонте">Мастер уточняет конкретный объём работ после диагностики. Для встроенной техники сначала согласуйте доступ к прибору.</Heading>
        <div className="mw-media">
          <div className="mw-cards">{microwaveWorks.map(work=><article className="mw-card" key={work.id}><h3>{work.name}</h3><p>{work.description}</p></article>)}</div>
          <Image unoptimized src="/microwaves/repair.webp" width={627} height={627} alt="Иллюстрация профессионального внешнего осмотра микроволновой печи"/>
        </div>
      </div></section>
      <section id="prices" className="section mw-band mw-light"><div className="container">
        <Heading title="Калькулятор стоимости ремонта">Заполните данные для обращения. Смету в BYN согласовывают после определения причины и стоимости деталей.</Heading>
        <MicrowaveCalculator models={microwaveModels.map(({brand,model,kind,controls,inverter,installation,grill,convection})=>({brand,model,kind,controls,inverter,installation,grill,convection}))} symptoms={microwaveSymptoms.map(({id,title,category})=>({id,title,category}))}/>
      </div></section>
      <section id="error-codes" className="section mw-band mw-dark"><div className="container">
        <Heading title="Коды ошибок микроволновых печей">{microwaveErrorCodeReference.scope}</Heading>
        <MicrowaveErrorSearch items={microwaveErrorCodes} base={microwaveGuide} pageSize={12}/>
        <div className="mw-related"><Link className="btn primary" href={microwaveGuide}>Открыть справочник <ArrowRight size={17}/></Link></div>
      </div></section>
      <section id="models" className="section mw-band mw-light mw-paired-start"><div className="container">
        <Heading title="Каталог моделей">Сверьте полное обозначение с шильдиком. Рынок в записи относится к источнику модели. Наличие модели в каталоге не подтверждает возможность выезда или наличие деталей.</Heading>
        <MicrowaveCatalog models={models}/>
      </div></section>
      <section id="manuals" className="section mw-band mw-light mw-paired-end"><div className="container">
        <Heading title="Инструкции по эксплуатации">В библиотеке собраны руководства с проверенной привязкой к модели. Перед использованием проверьте региональный суффикс и язык.</Heading>
        <MicrowaveLibraryStats/>
        <Link className="btn primary" href={microwaveManuals}>Найти руководство <ArrowRight size={17}/></Link>
      </div></section>
      <section id="service" className="section process-section mw-band mw-dark"><div className="container">
        <Heading title="Как обратиться за ремонтом в Гродно"/>
        <div className="steps-grid">{[
          ["Опишите проблему","Назовите адрес, модель, основные признаки и когда они появились. Уточните, встроен ли прибор."],
          ["Согласуйте диагностику","По телефону уточним возможность выезда и условия осмотра. Подготовьте фото шильдика и дисплея."],
          ["Получите смету","После проверки обсудите с мастером причину, необходимые детали и стоимость до начала работ."],
        ].map(([title,text],i)=><article className="mw-card" key={title}><span aria-hidden="true">{i+1}</span><h3>{title}</h3><p>{text}</p></article>)}</div>
      </div></section>
      <section id="professional" className="section container">
        <Heading title="Особенности профессионального ремонта СВЧ-печей">Опасное напряжение может сохраняться даже после отключения прибора от розетки. Внешние наблюдения помогают описать проблему, а внутренние проверки выполняет специалист.</Heading>
        <div className="mw-cards">
          <article className="mw-card"><Image unoptimized src="/microwaves/door.webp" width={627} height={627} alt="Закрытая дверца микроволновой печи"/><h3>Дверца и блокировки</h3><p>Механизм закрывания и защитные устройства работают вместе. Повреждение дверцы или самостоятельный запуск требуют прекращения эксплуатации и проверки безопасности.</p></article>
          <article className="mw-card"><Image unoptimized src="/microwaves/turntable.webp" width={627} height={627} alt="Стеклянная поворотная тарелка в камере печи"/><h3>Разные цепи, разные симптомы</h3><p>Вращение тарелки и подсветка не подтверждают работу СВЧ-нагрева. Отдельно проверяют режимы гриля и конвекции, если они предусмотрены.</p></article>
        </div>
      </section>
      <section id="care" className="section mw-band mw-light mw-paired-start"><div className="container">
        <div className="mw-media"><div>
          <Heading title="Как следить за работой микроволновой печи"/>
          <ul className="mw-plain">
            <li>Используйте посуду, разрешённую для выбранной программы. Соблюдайте указания производителя для металлических аксессуаров.</li>
            <li>Следите за чистотой камеры и дверцы. Способ очистки выбирайте по руководству.</li>
            <li>Оставляйте свободными вентиляционные отверстия, включая зазоры в нише.</li>
            <li>При искрении или дыме прекратите работу. При дыме держите дверцу закрытой, отключите питание, если это безопасно.</li>
          </ul>
        </div><Image unoptimized src="/microwaves/care.webp" width={627} height={627} alt="Камера микроволновой печи со следами загрязнений"/></div>
      </div></section>
      <section id="articles" className="section mw-band mw-light mw-paired-end"><div className="container">
        <Heading title="Полезные материалы"/>
        <div className="mw-cards">{[...journalCareB.filter(a=>a.category==="microwave"),...microwaveArticles].map(article=><article className="mw-card" key={article.slug}><ServiceArticlePhoto slug={article.slug} /><h3><Link href={articlePath(article)}>{article.title}</Link></h3><p>{article.description}</p></article>)}</div>
      </div></section>
      <section id="faq" className="section faq-section mw-band mw-dark"><div className="container faq-grid">
        <Heading title="Часто задаваемые вопросы"/>
        <div>{microwaveFaq.map(([question,answer])=><details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div>
      </div></section>
      <section id="related" className="section container">
        <Heading title="Другие услуги Codera в Гродно"/>
        <ul className="mw-plain">
          <li><Link href="/grodno/remont-posudomoechnyh-mashin/">Ремонт посудомоечных машин</Link></li>
          <li><Link href="/grodno/remont-duhovyh-shkafov/">Ремонт духовых шкафов</Link></li>
          <li><Link href="/grodno/remont-kofemashin/">Ремонт кофемашин</Link></li>
        </ul>
      </section>
      <section className="container"><h2>Полезно знать</h2><ServiceGuidePhoto category="microwave" /></section>
      <section id="contact" className="section mw-band mw-dark final-section"><div className="container"><div className="final-banner mw-contact-banner">
        <div className="final-art"><Microwave size={60} aria-hidden="true"/></div>
        <div><h2>Нужен ремонт микроволновой печи в Гродно?</h2><p>Назовите модель и опишите симптом, чтобы уточнить возможность выезда.</p></div>
        <a className="btn primary" href={`tel:${phone}`}><Phone size={18}/> {phoneDisplay}</a>
      </div></div></section>
    </main>
    <MicrowaveFooter/>
  </div>;
}
