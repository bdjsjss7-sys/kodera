import { ServiceArticlePhoto } from "@/components/ServiceArticlePhoto";
import { ServiceGuidePhoto } from "@/components/ServiceGuidePhoto";
import {KitchenExpertGuide} from "@/components/KitchenExpertGuide";
import {hoodExpertScenarios} from "@/lib/expert-content/hood-guide";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Phone, Fan, Plug, Lightbulb, Volume2, Wind, TriangleAlert } from "lucide-react";
import { phone, phoneDisplay } from "@/lib/catalog";
import { journalCareB } from "@/lib/expert-content/journal-care-b";
import { articlePath } from "@/lib/articles";
import { rangeHoodArticles } from "@/lib/range-hood-articles";
import { rangeHoodModels } from "@/lib/range-hood-catalog";
import { rangeHoodSymptoms } from "@/lib/range-hood-diagnostics";
import { rangeHoodErrorCodes, rangeHoodErrorCodeReference } from "@/lib/range-hood-error-codes";
import { rangeHoodPath, rangeHoodGuide, rangeHoodManuals, rangeHoodTypes, rangeHoodWorks, rangeHoodFaq } from "@/lib/range-hood-content";
import { homeCrumb, rangeHoodCrumb, rangeHoodMetadata, rangeHoodBrands, rangeHoodBrandPath, rangeHoodFaultPath, rangeHoodFaultBase, rangeHoodTypePath } from "@/lib/range-hood-routes";
import { rangeHoodModelsWithManualPaths } from "@/lib/range-hood-library";
import { RangeHoodHeader, RangeHoodHero, RangeHoodBrands } from "@/components/RangeHoodHero";
import { RangeHoodFooter, RangeHoodSchema } from "@/components/RangeHoodShell";
import { RangeHoodLibraryStats } from "@/components/RangeHoodLibraryStats";
import { RangeHoodCalculator, RangeHoodCatalog, RangeHoodDiagnosticSearch, RangeHoodErrorSearch } from "@/components/RangeHoodTools";

export const metadata = rangeHoodMetadata(
  "Ремонт кухонных вытяжек в Гродно",
  "Ремонт вытяжек на кухне в Гродно. Диагностика тяги, мотора, платы и подсветки, инструкции, индикаторы и согласование стоимости.",
  rangeHoodPath,
);

const problemCards = [
  { icon: Plug, id: "ne-vklyuchaetsya", text: "На панели нет реакции или индикации." },
  { icon: Fan, id: "ne-vklyuchaetsya-dvigatel", text: "Индикация может работать, а вентилятор стоит." },
  { icon: Wind, id: "slabaya-tyaga", text: "Фильтры, режим и состояние канала влияют на поток." },
  { icon: Volume2, id: "silno-shumit", text: "Новый гул, свист или вибрация требуют проверки." },
  { icon: Lightbulb, id: "ne-vklyuchaetsya-podsvetka", text: "Проверьте, реагирует ли вытяжка на другие команды." },
  { icon: TriangleAlert, id: "zapah-gari", text: "Прекратите пользоваться вытяжкой до осмотра." },
];

const configurationExamples = [
  ["Управление","Механические переключатели, электронные кнопки, сенсорные панели и пульты отличаются устройством. Перед обращением отметьте, с каких органов управления прибор реагирует."],
  ["Направление воздуха","Отвод направляет поток в предусмотренный канал. Рециркуляция возвращает воздух через фильтр. Комбинированная модель может поддерживать оба варианта, но конкретный монтаж определяет действующий режим."],
  ["Дополнительные функции","Автоматическое управление, связь с панелью и количество двигателей зависят от модели. Для диагностики важны документированная комплектация и точный индекс."],
] as const;

const professionalAreas = [
  ["electronics","Электронное управление","Когда индикация переключается, а двигатель и свет молчат, проверяют импульсное питание, низковольтную связь и выходы нагрузки. Реле и симисторы применяются в разных схемах. Компонентный ремонт или замена модуля зависят от результатов осмотра.","Редакционная иллюстрация электронной платы вытяжки"],
  ["controls","Кнопки, сенсоры и энкодеры","Пульт, кнопочная или сенсорная плата и главный модуль выполняют разные функции. Отдельно проверяют принимаемые команды, работу дисплея и связь с варочной панелью, если она предусмотрена.","Панель управления кухонной вытяжки"],
  ["motor","Двигатель и крепления","Гул без потока может быть связан с приводом, турбиной или креплением. Конденсатор проверяют только у применимых двигателей. У некоторых моделей применяется бесщёточный двигатель с электронным управлением. Схему и совместимость сверяют по модели.","Редакционная иллюстрация двигателя кухонной вытяжки"],
  ["impeller","Турбина и крыльчатка","Новый свист, скрежет или вибрация помогают локализовать источник. Положение корпуса, опоры и воздушный тракт оценивают отдельно.","Крыльчатка вытяжки"],
  ["led","Освещение","Драйвер, модуль светодиодов, выключатель и команда включения проверяются раздельно. Подбор детали зависит от ревизии и схемы прибора.","Светодиодный модуль вытяжки"],
  ["valve","Обратный клапан","Стук и обратный поток могут зависеть от клапана или остального канала. Общедомовой участок проверяет обслуживающая организация.","Обратный клапан воздушного канала"],
] as const;

function Heading({title,children}: {title:string;children?:React.ReactNode}) {
  return <div className="section-heading rh-heading"><h2>{title}</h2>{children && <p>{children}</p>}</div>;
}

export default function RangeHoodPage() {
  const models = rangeHoodModelsWithManualPaths(rangeHoodModels);

  const brands = rangeHoodBrands.map(name=>({name,href:rangeHoodBrandPath(name)}));
  return <div className="coffee-page range-hood-page">
    <RangeHoodSchema crumbs={[homeCrumb,rangeHoodCrumb]}/>
    <RangeHoodHeader/>
    <main>
      <RangeHoodHero/>
      <RangeHoodBrands brands={brands}/>
      <section id="problems" className="section container issues-section">
        <Heading title="Что случилось с вытяжкой?">Выберите наблюдаемый признак. Один симптом может иметь несколько причин.</Heading>
        <div className="problem-grid">{problemCards.map(({icon:Icon,id,text})=>{const entry=rangeHoodSymptoms.find(item=>item.id===id); if(!entry) return null;return <Link href={rangeHoodFaultPath(id)} className="problem-card" key={id}><span className="issue-icon"><Icon size={24}/></span><strong>{entry.title}</strong><small>{text}</small><ArrowRight size={17} aria-hidden="true"/></Link>;})}</div>
      </section>
      <section id="diagnostics" className="section diagnostics-section rh-band rh-dark"><div className="container">
        <Heading title="Диагностика по симптомам">Найдите признак и посмотрите, что можно проверить без разборки. При дыме, запахе гари, перегреве или повторном срабатывании автомата прекратите эксплуатацию.</Heading>
        <RangeHoodDiagnosticSearch items={rangeHoodSymptoms} base={rangeHoodFaultBase}/>
      </div></section>
      <div className="container"><KitchenExpertGuide title="Как различить автоматику, шум и остановку вытяжки" scenarios={hoodExpertScenarios} manuals="/instrukcii/kuhonnye-vytyazhki/"/></div><section id="types" className="section container">
        <Heading title="Типы кухонных вытяжек">Конструкция, монтаж, управление и режим вентиляции описывают разные свойства одной модели.</Heading>
        <div className="rh-cards rh-type-cards">{rangeHoodTypes.map(type=><article className="rh-card" key={type.id} id={`types-${type.id}`}>
          <Image unoptimized src={`/range-hoods/${type.id}.webp`} width={512} height={512} alt={type.title}/>
          <h3><Link href={rangeHoodTypePath(type.id)}>{type.title}</Link></h3><p>{type.description}</p>
        </article>)}</div>
        <div className="rh-cards rh-system-cards">{configurationExamples.map(([title,text])=><article className="rh-card" key={title}><h3>{title}</h3><p>{text}</p></article>)}</div>
      </section>
      <section id="works" className="section rh-band rh-dark"><div className="container">
        <Heading title="Какие узлы проверяют при ремонте">Мастер уточняет конкретный объём работ после диагностики. Для встроенной техники сначала согласуйте доступ к прибору.</Heading>
        <div className="rh-media">
          <div className="rh-cards">{rangeHoodWorks.map(work=><article className="rh-card" key={work.id}><h3>{work.name}</h3><p>{work.description}</p></article>)}</div>
          <Image unoptimized src="/range-hoods/repair.webp" width={512} height={512} alt="Редакционная иллюстрация профессионального осмотра кухонной вытяжки"/>
        </div>
      </div></section>
      <section id="prices" className="section rh-band rh-light"><div className="container">
        <Heading title="Калькулятор стоимости ремонта">Заполните данные для обращения. Смету в BYN согласовывают после определения причины и стоимости деталей.</Heading>
        <RangeHoodCalculator models={rangeHoodModels.map(({brand,model,kind,controls,installation,ventilation})=>({brand,model,kind,controls,installation,ventilation}))} symptoms={rangeHoodSymptoms.map(({id,title,category})=>({id,title,category}))}/>
      </div></section>
      <section id="error-codes" className="section rh-band rh-dark"><div className="container">
        <Heading title="Коды ошибок и индикаторы вытяжек">{rangeHoodErrorCodeReference.scope}</Heading>
        <RangeHoodErrorSearch items={rangeHoodErrorCodes} base={rangeHoodGuide} pageSize={12}/>
        <div className="rh-related"><Link className="btn primary" href={rangeHoodGuide}>Открыть справочник <ArrowRight size={17}/></Link></div>
      </div></section>
      <section id="models" className="section rh-band rh-light rh-paired-start"><div className="container">
        <Heading title="Каталог моделей">Сверьте полное обозначение с шильдиком. Рынок в записи относится к источнику модели. Наличие модели в каталоге не подтверждает возможность выезда или наличие деталей.</Heading>
        <RangeHoodCatalog models={models}/>
      </div></section>
      <section id="manuals" className="section rh-band rh-light rh-paired-end"><div className="container">
        <Heading title="Инструкции по эксплуатации">В библиотеке собраны руководства с проверенной привязкой к модели. Перед использованием проверьте региональный суффикс и язык.</Heading>
        <RangeHoodLibraryStats/>
        <Link className="btn primary" href={rangeHoodManuals}>Найти руководство <ArrowRight size={17}/></Link>
      </div></section>
      <section id="service" className="section process-section rh-band rh-dark"><div className="container">
        <Heading title="Как обратиться за ремонтом в Гродно"/>
        <div className="steps-grid">{[
          ["Опишите проблему","Назовите адрес, модель, основные признаки и когда они появились. Уточните, встроен ли прибор."],
          ["Согласуйте диагностику","По телефону уточним возможность выезда и условия осмотра. Подготовьте фото шильдика и дисплея."],
          ["Получите смету","После проверки обсудите с мастером причину, необходимые детали и стоимость до начала работ."],
        ].map(([title,text],i)=><article className="rh-card" key={title}><span aria-hidden="true">{i+1}</span><h3>{title}</h3><p>{text}</p></article>)}</div>
      </div></section>
      <section id="professional" className="section container">
        <Heading title="Особенности профессионального ремонта вытяжек">Питание, управляющие команды и работа нагрузки проверяются отдельно. Без снятия корпуса владелец может описать показания и внешний симптом.</Heading>
        <div className="rh-cards rh-professional">{professionalAreas.map(([id,title,description,alt])=><article className="rh-card" key={id}><Image unoptimized src={`/range-hoods/${id}.webp`} width={id==="electronics"||id==="controls"||id==="motor"?512:627} height={id==="electronics"||id==="controls"||id==="motor"?512:627} alt={alt}/><h3>{title}</h3><p>{description}</p></article>)}</div>
      </section>
      <section id="care" className="section rh-band rh-light rh-paired-start"><div className="container">
        <div className="rh-media"><div>
          <Heading title="Как следить за работой кухонной вытяжки"/>
          <ul className="rh-plain">
            <li>Очищайте и обслуживайте съёмные фильтры только по инструкции вашей модели при отключённой технике.</li>
            <li>При рециркуляции сверяйте тип и срок замены угольной кассеты. Уход за жировым фильтром выполняется отдельно.</li>
            <li>Не перекрывайте выходные отверстия, держите наружные решётки свободными.</li>
            <li>При обратном потоке зафиксируйте условия, когда он появляется. Изменения общедомового канала согласуются с обслуживающей организацией.</li>
          </ul>
        </div><div className="rh-cards rh-care-illustrations">
          <Image unoptimized src="/range-hoods/filters.webp" width={512} height={512} alt="Жировые и угольные фильтры кухонной вытяжки"/>
          <Image unoptimized src="/range-hoods/duct.webp" width={512} height={512} alt="Воздуховод кухонной вытяжки"/>
        </div></div>
      </div></section>
      <section id="articles" className="section rh-band rh-light rh-paired-end"><div className="container">
        <Heading title="Полезные материалы"/>
        <div className="rh-cards">{[...journalCareB.filter(a=>a.category==="rangeHood"),...rangeHoodArticles].map(article=><article className="rh-card" key={article.slug}><ServiceArticlePhoto slug={article.slug} /><h3><Link href={articlePath(article)}>{article.title}</Link></h3><p>{article.description}</p></article>)}</div>
      </div></section>
      <section id="faq" className="section faq-section rh-band rh-dark"><div className="container faq-grid">
        <Heading title="Часто задаваемые вопросы"/>
        <div>{rangeHoodFaq.map(([question,answer])=><details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div>
      </div></section>
      <section id="related" className="section container">
        <Heading title="Другие услуги Codera в Гродно"/>
        <ul className="rh-plain">
          <li><Link href="/grodno/remont-posudomoechnyh-mashin/">Ремонт посудомоечных машин</Link></li>
          <li><Link href="/grodno/remont-duhovyh-shkafov/">Ремонт духовых шкафов</Link></li>
          <li><Link href="/grodno/remont-kofemashin/">Ремонт кофемашин</Link></li>
        </ul>
      </section>
      <section className="container"><h2>Полезно знать</h2><ServiceGuidePhoto category="rangeHood" /></section>
      <section id="contact" className="section rh-band rh-dark final-section"><div className="container"><div className="final-banner rh-contact-banner">
        <div className="final-art"><Fan size={60} aria-hidden="true"/></div>
        <div><h2>Нужен ремонт кухонной вытяжки в Гродно?</h2><p>Назовите модель и опишите симптом, чтобы уточнить возможность выезда.</p></div>
        <a className="btn primary" href={`tel:${phone}`}><Phone size={18}/> {phoneDisplay}</a>
      </div></div></section>
    </main>
    <RangeHoodFooter/>
  </div>;
}
