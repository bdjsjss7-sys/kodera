import { ServiceArticlePhoto } from "@/components/ServiceArticlePhoto";
import { ServiceGuidePhoto } from "@/components/ServiceGuidePhoto";
import {KitchenExpertGuide} from "@/components/KitchenExpertGuide";
import {refrigeratorExpertScenarios} from "@/lib/expert-content/refrigerator-guide";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Phone, ThermometerSnowflake, Droplets, Snowflake, Plug, Volume2, Refrigerator } from "lucide-react";
import { phone, phoneDisplay } from "@/lib/catalog";
import { journalCareB } from "@/lib/expert-content/journal-care-b";
import { articlePath } from "@/lib/articles";
import { refrigeratorArticles } from "@/lib/refrigerator-articles";
import { refrigeratorModels } from "@/lib/refrigerator-catalog";
import { refrigeratorSymptoms } from "@/lib/refrigerator-diagnostics";
import { refrigeratorErrorCodes, refrigeratorErrorCodeReference } from "@/lib/refrigerator-error-codes";
import { refrigeratorPath, refrigeratorGuide, refrigeratorManuals, refrigeratorTypes, refrigeratorWorks, refrigeratorFaq } from "@/lib/refrigerator-content";
import { homeCrumb, refrigeratorCrumb, refrigeratorMetadata, refrigeratorBrands, refrigeratorBrandPath, refrigeratorFaultPath, refrigeratorFaultBase, refrigeratorTypePath } from "@/lib/refrigerator-routes";
import { refrigeratorModelsWithManualPaths } from "@/lib/refrigerator-library";
import { RefrigeratorHeader, RefrigeratorHero, RefrigeratorBrands } from "@/components/RefrigeratorHero";
import { RefrigeratorFooter, RefrigeratorSchema } from "@/components/RefrigeratorShell";
import { RefrigeratorLibraryStats } from "@/components/RefrigeratorLibraryStats";
import { RefrigeratorCalculator, RefrigeratorCatalog, RefrigeratorDiagnosticSearch, RefrigeratorErrorSearch } from "@/components/RefrigeratorTools";

export const metadata = refrigeratorMetadata(
  "Ремонт холодильников и морозильников в Гродно",
  "Холодильник не охлаждает, шумит или течёт? Диагностика, условия ремонта в Гродно, справочник ошибок и проверенные инструкции.",
  refrigeratorPath,
);

const problems = [
  { icon: ThermometerSnowflake, id: "ne-ohlazhdaet-kamera", name: "Не охлаждает", text: "В холодильной камере стало теплее обычного." },
  { icon: Snowflake, id: "ne-morozit", name: "Не морозит", text: "Продукты в морозильной камере размягчаются." },
  { icon: Droplets, id: "voda-pod-holodilnikom", name: "Появилась вода", text: "Лужа внутри, под прибором или у двери." },
  { icon: Plug, id: "ne-vklyuchaetsya", name: "Не включается", text: "Нет индикации или прибор не запускается." },
  { icon: Volume2, id: "povyshennyy-shum", name: "Шумит или щёлкает", text: "Звук изменился, появился гул или вибрация." },
  { icon: Refrigerator, id: "naled", name: "Намерзает лёд", text: "Наледь мешает двери или появляется снова." },
];

function Heading({title,children}: {title:string;children?:React.ReactNode}) {
  return <div className="section-heading fr-heading"><h2>{title}</h2>{children && <p>{children}</p>}</div>;
}

export default function RefrigeratorPage() {
  const models = refrigeratorModelsWithManualPaths(refrigeratorModels);
  const brands = refrigeratorBrands.map(name=>({name,href:refrigeratorBrandPath(name)}));
  return <div className="coffee-page refrigerator-page">
    <RefrigeratorSchema crumbs={[homeCrumb,refrigeratorCrumb]}/>
    <RefrigeratorHeader/>
    <main>
      <RefrigeratorHero/>
      <RefrigeratorBrands brands={brands}/>
      <section id="problems" className="section container issues-section">
        <Heading title="Что случилось с холодильником?">Выберите наблюдаемый признак. Один симптом может иметь несколько причин.</Heading>
        <div className="problem-grid">{problems.map(({icon:Icon,id,name,text})=><Link href={refrigeratorFaultPath(id)} className="problem-card" key={id}><span className="issue-icon"><Icon size={24}/></span><strong>{name}</strong><small>{text}</small><ArrowRight size={17} aria-hidden="true"/></Link>)}</div>
      </section>
      <section id="diagnostics" className="section diagnostics-section fr-band fr-dark"><div className="container">
        <Heading title="Диагностика по симптомам">Найдите признак и посмотрите, что можно проверить без разборки. При дыме, запахе гари, повреждении кабеля или воде возле розетки прекратите использование.</Heading>
        <RefrigeratorDiagnosticSearch items={refrigeratorSymptoms} base={refrigeratorFaultBase}/>
      </div></section>
      <div className="container"><KitchenExpertGuide title="Как различить похожие симптомы холодильника" scenarios={refrigeratorExpertScenarios} manuals={refrigeratorManuals} safetyText="Не повреждайте и не вскрывайте холодильный контур, не удаляйте лёд острыми предметами. При повреждении трубок избегайте источников возгорания, безопасно проветрите помещение и вызовите специалиста."/></div>
      <section id="types" className="section container">
        <Heading title="Холодильники и морозильная техника">Устройство камер, тип установки и система оттайки влияют на порядок проверки.</Heading>
        <div className="fr-cards fr-type-cards">{refrigeratorTypes.map(type=><article className="fr-card" key={type.id} id={`types-${type.id}`}>
          <Image unoptimized src={`/refrigerators/${type.id}.webp`} width={512} height={512} alt={type.title}/>
          <h3><Link href={refrigeratorTypePath(type.id)}>{type.title}</Link></h3><p>{type.description}</p>
        </article>)}</div>
        <div className="fr-cards fr-system-cards">
          <article className="fr-card"><Image unoptimized src="/refrigerators/nofrost.webp" width={512} height={512} alt="Внутренняя камера с вентиляционными отверстиями"/><h3>No Frost</h3><p>При сбое оттайки холодный воздух может хуже поступать в соседнюю камеру. Не снимайте внутренние панели.</p></article>
          <article className="fr-card"><Image unoptimized src="/refrigerators/kapelnaya.webp" width={512} height={512} alt="Задняя стенка камеры с каплями конденсата"/><h3>Капельная система</h3><p>Капли на задней стенке могут быть штатными. Вода на дне камеры и быстро возвращающийся лёд требуют отдельной проверки.</p></article>
        </div>
      </section>
      <section id="works" className="section fr-band fr-dark"><div className="container">
        <Heading title="Какие узлы проверяют при ремонте">Мастер уточняет конкретный объём работ после диагностики. Для встроенной техники сначала согласуйте доступ к прибору.</Heading>
        <div className="fr-media">
          <div className="fr-cards">{refrigeratorWorks.map(work=><article className="fr-card" key={work.id}><h3>{work.name}</h3><p>{work.description}</p></article>)}</div>
          <Image unoptimized src="/refrigerators/gasket-inspection.webp" width={512} height={512} alt="Иллюстрация осмотра уплотнителя двери холодильника"/>
        </div>
      </div></section>
      <section id="prices" className="section fr-band fr-light"><div className="container">
        <Heading title="Калькулятор стоимости ремонта">Заполните данные для обращения. Смету в BYN согласовывают после определения причины и стоимости деталей.</Heading>
        <RefrigeratorCalculator models={refrigeratorModels.map(({brand,model,kind})=>({brand,model,kind}))} symptoms={refrigeratorSymptoms.map(({id,title,category})=>({id,title,category}))}/>
      </div></section>
      <section id="error-codes" className="section fr-band fr-dark"><div className="container">
        <Heading title="Коды ошибок холодильников">{refrigeratorErrorCodeReference.scope}</Heading>
        <RefrigeratorErrorSearch items={refrigeratorErrorCodes} base={refrigeratorGuide}/>
        <div className="fr-related"><Link className="btn primary" href={refrigeratorGuide}>Открыть справочник <ArrowRight size={17}/></Link></div>
      </div></section>
      <section id="models" className="section fr-band fr-light fr-paired-start"><div className="container">
        <Heading title="Каталог моделей">Сверьте полное обозначение с шильдиком. Рынок в записи относится к источнику модели. Наличие модели в каталоге не подтверждает возможность выезда или наличие деталей.</Heading>
        <RefrigeratorCatalog models={models}/>
      </div></section>
      <section id="manuals" className="section fr-band fr-light fr-paired-end"><div className="container">
        <Heading title="Инструкции по эксплуатации">В библиотеке собраны руководства с проверенной привязкой к модели. Перед использованием проверьте региональный суффикс и язык.</Heading>
        <RefrigeratorLibraryStats/>
        <Link className="btn primary" href={refrigeratorManuals}>Найти руководство <ArrowRight size={17}/></Link>
      </div></section>
      <section id="service" className="section process-section fr-band fr-dark"><div className="container">
        <Heading title="Как обратиться за ремонтом в Гродно"/>
        <div className="steps-grid">{[
          ["Опишите проблему","Назовите адрес, модель, основные признаки и когда они появились. Уточните, встроен ли прибор."],
          ["Согласуйте диагностику","По телефону уточним возможность выезда и условия осмотра. Подготовьте фото шильдика и дисплея."],
          ["Получите смету","После проверки обсудите с мастером причину, необходимые детали и стоимость до начала работ."],
        ].map(([title,text],i)=><article className="fr-card" key={title}><span aria-hidden="true">{i+1}</span><h3>{title}</h3><p>{text}</p></article>)}</div>
      </div></section>
      <section id="care" className="section fr-band fr-light fr-paired-start"><div className="container">
        <div className="fr-media"><div>
          <Heading title="Как следить за работой холодильника"/>
          <ul className="fr-plain">
            <li>Оставляйте предусмотренные инструкцией зазоры и держите вентиляционные отверстия свободными.</li>
            <li>Проверяйте настройки после перебоев питания и не оставляйте дверь открытой без необходимости.</li>
            <li>При повторной наледи запишите, где она появляется. Размораживайте прибор только по инструкции.</li>
            <li>При потере охлаждения держите камеры закрытыми и отдельно оцените сохранность скоропортящихся продуктов.</li>
          </ul>
        </div><Image unoptimized src="/refrigerators/icing.webp" width={512} height={512} alt="Наледь около выдвижного ящика морозильной камеры"/></div>
      </div></section>
      <section id="articles" className="section fr-band fr-light fr-paired-end"><div className="container">
        <Heading title="Полезные материалы"/>
        <div className="fr-cards">{[...journalCareB.filter(a=>a.category==="refrigerator"),...refrigeratorArticles].map(article=><article className="fr-card" key={article.slug}><ServiceArticlePhoto slug={article.slug} /><h3><Link href={articlePath(article)}>{article.title}</Link></h3><p>{article.description}</p></article>)}</div>
      </div></section>
      <section id="faq" className="section faq-section fr-band fr-dark"><div className="container faq-grid">
        <Heading title="Часто задаваемые вопросы"/>
        <div>{refrigeratorFaq.map(([question,answer])=><details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div>
      </div></section>
      <section id="related" className="section container">
        <Heading title="Другие услуги Codera в Гродно"/>
        <ul className="fr-plain">
          <li><Link href="/grodno/remont-posudomoechnyh-mashin/">Ремонт посудомоечных машин</Link></li>
          <li><Link href="/grodno/remont-duhovyh-shkafov/">Ремонт духовых шкафов</Link></li>
          <li><Link href="/grodno/remont-kofemashin/">Ремонт кофемашин</Link></li>
        </ul>
      </section>
      <section className="container"><h2>Полезно знать</h2><ServiceGuidePhoto category="refrigerator" /></section>
      <section id="contact" className="section fr-band fr-dark final-section"><div className="container"><div className="final-banner fr-contact-banner">
        <div className="final-art"><Refrigerator size={60} aria-hidden="true"/></div>
        <div><h2>Нужен ремонт холодильника в Гродно?</h2><p>Назовите модель и опишите симптом, чтобы уточнить возможность выезда.</p></div>
        <a className="btn primary" href={`tel:${phone}`}><Phone size={18}/> {phoneDisplay}</a>
      </div></div></section>
    </main>
    <RefrigeratorFooter/>
  </div>;
}
