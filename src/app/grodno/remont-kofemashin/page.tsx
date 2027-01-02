import styles from "./coffee.module.css";
import {CoffeeDiagnosticGuide,CoffeeCareGuide} from "./CoffeeExpertSections";
import { CoderaWordmark } from "@/components/CoderaWordmark";
import {ManualLibraryLink} from "@/components/ManualLibraryLink";
import {ArticleCards} from "@/components/ArticleCards";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Phone, MapPin, ShieldCheck, CircleDollarSign, Droplets, Coffee, Settings2, AlertTriangle, Check, Plug, Thermometer, Volume2, ArrowUpRight, Home, ClipboardCheck, ChevronRight, HeartHandshake, Sparkles } from "lucide-react";
import {phone,phoneDisplay} from "@/lib/catalog";
import { BrandLogo } from "@/components/BrandLogo";
import {ApplianceErrorSearch} from "@/components/ApplianceErrorSearch";
import {coffeeSearchGroups} from "@/lib/appliance-error-search";
import {brandSlug,brandServicePath,guidePath,errorBrands} from "@/lib/coffee-routes";
import {absoluteUrl,coffeeServicePath} from "@/lib/seo";
export const metadata: Metadata = {
 title:"Ремонт кофемашин в Гродно — выезд на дом",
 description:"Ремонт кофемашин в Гродно: диагностика по симптомам, коды ошибок 21 марки, обслуживание, цены в BYN и согласование выезда.",
 alternates:{canonical:coffeeServicePath},
 openGraph:{type:"website",locale:"ru_BY",title:"Ремонт кофемашин в Гродно | Codera",description:"Диагностика по модели и симптомам, примеры стоимости в BYN и согласование выезда в Гродно.",url:absoluteUrl(coffeeServicePath),images:[{url:"/coffee-hero-hq.webp",alt:"Кофемашина Codera"}]},
 twitter:{card:"summary_large_image",images:["/coffee-hero-hq.webp"]}
};
const problems=[
 {icon:Plug,label:"Не включается",desc:"Не реагирует на кнопку питания"},
 {icon:Droplets,label:"Не подаёт воду",desc:"Нет подачи воды или кофе"},
 {icon:Coffee,label:"Плохо готовит кофе",desc:"Слабый кофе, нарушена дозировка"},
 {icon:Settings2,label:"Не мелет зерно",desc:"Не работает кофемолка"},
 {icon:Thermometer,label:"Не нагревает воду",desc:"Кофе остаётся холодным"},
 {icon:Sparkles,label:"Нужна чистка",desc:"Накипь, загрязнение системы"},
 {icon:AlertTriangle,label:"Ошибка на дисплее",desc:"Появился код неисправности"},
 {icon:Volume2,label:"Шумит при работе",desc:"Посторонние звуки и вибрации"}
];
const brands=["De’Longhi","Philips","Saeco","Bosch","Siemens","Jura","Nivona","Krups","Melitta","Polaris","Miele","Gaggia","Nespresso","Smeg","Ariete","Bork","Redmond","Electrolux","Tchibo","Kenwood","Kaffit"];
const services=[
  [
    "Диагностика неисправности",
    "от 30 BYN"
  ],
  [
    "Декальцинация и очистка кофейных масел",
    "от 45 BYN"
  ],
  [
    "Комплексное техническое обслуживание",
    "от 85 BYN"
  ],
  [
    "Обслуживание заварочного блока",
    "от 45 BYN"
  ],
  [
    "Замена уплотнений, устранение протечки",
    "от 35 BYN"
  ],
  [
    "Ремонт гидросистемы, помпы или клапанов",
    "от 45 BYN"
  ],
  [
    "Ремонт и настройка кофемолки",
    "от 50 BYN"
  ],
  [
    "Ремонт привода заварочного блока",
    "от 60 BYN"
  ],
  [
    "Ремонт капучинатора и паровой системы",
    "от 45 BYN"
  ],
  [
    "Ремонт нагревательного узла",
    "от 55 BYN"
  ],
  [
    "Замена датчиков и восстановление проводки",
    "от 40 BYN"
  ],
  [
    "Ремонт электронной платы управления",
    "от 75 BYN"
  ]
];
const steps=[
 ["01","Заявка","Расскажите, что случилось с кофемашиной"],
 ["02","Согласование","Уточняем модель, адрес и удобное время"],
 ["03","Диагностика","Мастер определяет причину неисправности"],
 ["04","Стоимость","Согласовываем работы и цену до ремонта"],
 ["05","Результат","Выполняем ремонт и объясняем результат"]
];
const machineTypes=[
 {name:"Автоматические",detail:"В автоматах дозирование, помол, заваривание и подача воды образуют один цикл. Для молочных моделей отдельно уточняют конструкцию капучинатора.",icon:Coffee},
 {name:"Рожковые",detail:"Рожковые машины используют фильтродержатель. Важны корзина, помол, дозирование кофе и пролив; паровая насадка имеет собственные особенности.",icon:Settings2},
 {name:"Капсульные",detail:"В капсульных машинах учитывают систему капсул, закрытие головки, подачу воды и индикацию именно этой серии.",icon:Droplets},
 {name:"Встраиваемые",detail:"Встроенные модели различаются по способу доступа, водоснабжению и конструкции. Не снимайте прибор из ниши самостоятельно; возможность выезда уточняется.",icon:Home}
];
const diagnosticCases=[
  {
    "title": "Кофе стал слабым или водянистым",
    "cause": "Износ жерновов, неправильная дозировка, загрязнение заварочного узла.",
    "next": "Измеряем дозу, проверяем помол, таблетку и пролив.",
    "solution": "Настройка дозировки и помола, обслуживание заварочного узла, ремонт привода или замена жерновов по результатам проверки."
  },
  {
    "title": "Кофемашина не включается",
    "cause": "Кабель питания, выключатель, защитные элементы или электронный модуль.",
    "next": "Проверяем питание и низковольтные цепи управления.",
    "solution": "Восстановление питания, ремонт платы или замена неисправного элемента."
  },
  {
    "title": "Вода скапливается в поддоне",
    "cause": "Износ уплотнений, дренажного клапана или штатный сброс воды.",
    "next": "Определяем источник и объём утечки при рабочем цикле.",
    "solution": "Замена уплотнений, обслуживание или ремонт дренажного клапана при подтверждённой неисправности."
  },
  {
    "title": "Кофемашина протекает снизу",
    "cause": "Трещины в шлангах, баке, соединениях или нагревательном узле.",
    "next": "Проверяем герметичность гидросистемы.",
    "solution": "Восстановление соединений, замена повреждённых деталей."
  },
  {
    "title": "Кофе не поступает в чашку",
    "cause": "Засор, воздушная пробка, неисправная помпа или клапан.",
    "next": "Проверяем расход воды, давление и проходимость тракта.",
    "solution": "Очистка гидросистемы, устранение завоздушивания, ремонт клапанов или замена помпы."
  },
  {
    "title": "Кофемолка не мелет зерно",
    "cause": "Заклинивание жерновов, износ двигателя или неисправность управления.",
    "next": "Проверяем механическую часть, двигатель и питание.",
    "solution": "Удаление посторонних предметов, обслуживание жерновов, ремонт привода."
  },
  {
    "title": "Кофе холодный или едва тёплый",
    "cause": "Накипь, неисправность термодатчика или нагревателя.",
    "next": "Измеряем температуру, проверяем нагревательный контур.",
    "solution": "Декальцинация при наличии накипи, замена датчика или нагревательного узла."
  },
  {
    "title": "Не взбивает молоко",
    "cause": "Загрязнение капучинатора, подсос воздуха, нарушение подачи пара.",
    "next": "Проверяем молочный тракт, паровой контур и уплотнения.",
    "solution": "Очистка системы, восстановление герметичности, ремонт клапана или парового узла."
  },
  {
    "title": "Заварочный блок заклинивает",
    "cause": "Загрязнение, износ механизма, редуктора или датчиков положения.",
    "next": "Проверяем ход механизма и работу привода.",
    "solution": "Обслуживание и ремонт заварочного блока, восстановление привода."
  },
  {
    "title": "Кофемашина шумит или трещит",
    "cause": "Износ помпы, редуктора, жерновов или недостаточная подача воды.",
    "next": "Определяем источник шума и проверяем узел под нагрузкой.",
    "solution": "Устранение засора, обслуживание механизма или замена изношенных деталей."
  },
  {
    "title": "Не видит воду или контейнер",
    "cause": "Поплавок, магнит, датчик уровня или положения, контакты.",
    "next": "Проверяем датчики, проводку и реакцию электроники.",
    "solution": "Очистка, восстановление контактов или замена неисправного датчика."
  },
  {
    "title": "На дисплее код ошибки",
    "cause": "Нарушение работы датчиков, гидравлики, привода или электроники.",
    "next": "Сопоставляем код с конкретной моделью и проверяем соответствующий узел.",
    "solution": "Устранение подтверждённой причины ошибки, контрольный цикл приготовления."
  },
  {
    "title": "Кофе течёт слишком медленно",
    "cause": "Слишком мелкий помол, засор фильтра или недостаточное давление.",
    "next": "Проверяем настройки, проходимость и давление.",
    "solution": "Коррекция помола, очистка тракта, ремонт гидросистемы."
  },
  {
    "title": "Кофемашина выключается во время работы",
    "cause": "Перегрев, нестабильное питание или защитное отключение.",
    "next": "Проверяем температурные датчики, питание и нагрузку.",
    "solution": "Устранение причины перегрева, ремонт цепей питания или неисправного узла."
  }
];
const careItems=[
 ["Очищайте съёмные детали","Промывайте поддон и контейнер для жмыха по инструкции к вашей модели."],
 ["Следите за системой молока","После молочных напитков запускайте предусмотренную производителем очистку."],
 ["Используйте подходящую воду","Качество воды и настройки жёсткости влияют на образование накипи."],
 ["Не игнорируйте уведомления","Очистку и декальцинацию выполняйте средствами, разрешёнными производителем."],
];
const priceFactors=[
 ["Модель и конструкция","У разных брендов и моделей неодинаковый доступ к деталям и объём разборки."],
 ["Что именно неисправно","Схожие симптомы бывают при разных причинах, поэтому необходима проверка."],
 ["Стоимость запчастей","Оригинальная деталь или совместимый аналог обсуждаются до установки."],
 ["Условия ремонта","Возможность работы на дому и необходимость повторного визита уточняются заранее."]
];
const prepareItems=[
 "Подготовьте марку и модель с шильдика или документов.",
 "Запишите ошибку на дисплее или сделайте её фотографию.",
 "Если машина протекает, искрит, дымит или пахнет горелым, прекратите использование, обесточьте её, если безопасно, и не включайте повторно.",
 "Освободите место вокруг прибора и сохраните комплектующие, которые уже снимали.",
 "Сообщите, проводилась ли ранее чистка, ремонт или замена деталей.",
 "Уточните, в каком режиме возник сбой: запуск, помол, приготовление, молоко, горячая вода или промывка.",
 "Если ошибка мигает, запишите цвет и последовательность индикации; не запускайте опасно неисправный прибор ради видео."
];
const faq=[
 ["Нужно ли самостоятельно разбирать кофемашину до приезда мастера?","Нет. При работе с электрическими и нагревательными узлами самостоятельная разборка может быть опасной. Лучше сообщить симптомы и модель."],
 ["Можно ли пользоваться кофемашиной, если она течёт?","Если источник протечки неясен, лучше прекратить использование и отключить прибор от сети, если это безопасно. Вода может попасть на электрические части."],
 ["Поможет ли обычная декальцинация при любой ошибке?","Нет. Удаление накипи помогает только при определённых загрязнениях и не заменяет диагностику неисправных датчиков, электрики или механики."],
 ["Можно ли отремонтировать кофемашину на дому?","Многие неисправности можно устранить на месте. Если потребуется оборудование мастерской, специалист заранее объяснит причину и варианты дальнейшей работы."],
 ["Сколько стоит ремонт кофемашины?","Цена зависит от модели, причины неисправности, сложности работ и необходимых деталей. Стоимость согласовывается после диагностики, до начала ремонта."],
 ["Какие марки кофемашин вы обслуживаете?","В перечне — De’Longhi, Philips, Saeco, Bosch, Siemens, Jura, Nivona, Krups, Melitta и другие. Возможность ремонта конкретной модели уточняется при обращении."],
 ["Сколько времени занимает ремонт?","Это зависит от неисправности и наличия запчастей. Срок специалист уточнит после диагностики."],
 ["Можно ли вызвать мастера по Гродно?","Да, оставьте обращение по телефону. Адрес и возможность выезда согласуем перед назначением мастера."],
 ["Есть ли гарантия?","На все виды выполненных работ предусмотрена гарантия до 24 месяцев. Конкретный срок и покрытие согласуются и фиксируются при оформлении заказа."],
 ["Почему кофе стал слабым, хотя крепость установлена на максимум?","Параметр крепости и объём напитка различаются. У автоматов проверяют дозирование, помол и заваривание; по вкусу или виду жмыха нельзя установить причину."],
 ["Вода в поддоне всегда означает поломку?","У ряда автоматических моделей штатная промывка направляет часть воды в поддон. Если количество внезапно изменилось, вода появляется в простое или под корпусом, требуется оценка ситуации."],
 ["Нужно ли снимать заварочный блок для очистки?","Только если это предусмотрено именно вашей моделью. У одних автоматов блок съёмный, у других уход выполняется встроенной программой. Не извлекайте детали силой."],
 ["Можно ли заменить очиститель молочной системы средством от накипи?","Нет, задачи у этих средств разные. Используйте только подходящее средство и предусмотренную производителем программу."],
 ["Что делать, если ошибка повторилась после чистки?","Запишите точную индикацию, программу и этап остановки. Не повторяйте очистку вслепую: причина может не относиться к загрязнению."]
];
export default function CoffeePage(){const structuredData={"@context":"https://schema.org","@graph":[{"@type":"Organization","@id":absoluteUrl("/#organization"),name:"Codera",url:absoluteUrl("/"),telephone:phone},{"@type":"Service","@id":absoluteUrl(coffeeServicePath+"#service"),name:"Ремонт кофемашин в Гродно",serviceType:"Ремонт кофемашин",url:absoluteUrl(coffeeServicePath),provider:{"@id":absoluteUrl("/#organization")},areaServed:{"@type":"City",name:"Гродно",containedInPlace:{"@type":"Country",name:"Беларусь"}}},{"@type":"BreadcrumbList",itemListElement:[{"@type":"ListItem",position:1,name:"Главная",item:absoluteUrl("/")},{"@type":"ListItem",position:2,name:"Ремонт кофемашин в Гродно",item:absoluteUrl(coffeeServicePath)}]}]};return <div className={`coffee-page ${styles.coffee}`}><link rel="preload" as="image" href="/coffee-hero-mobile.webp" media="(max-width: 760px)"/><link rel="preload" as="image" href="/coffee-hero-hq.webp" media="(min-width: 761px)"/><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(structuredData).replace(/</g,"\\u003c")}}/>
 <header className="topbar"><div className="container top-inner"><Link className="logo" href="/"><CoderaWordmark /></Link><span className="top-sub">Выездной сервис<br/>бытовой техники</span><nav aria-label="Основное меню"><a href="#problems">Неисправности</a><a href="#brands">Бренды</a><a href="#error-codes">Коды ошибок</a><a href="#prices">Стоимость</a><a href="#warranty">Гарантия</a><a href="#care">Уход</a><a href="#faq">Вопросы</a></nav><details className="codera-mobile-menu"><summary aria-label="Открыть меню">☰</summary><div><a href="#problems">Неисправности</a><a href="#brands">Производители</a><a href="#error-codes">Коды ошибок</a><a href="#prices">Цены</a><a href="#warranty">Гарантия</a><a href="#faq">Вопросы</a><a href="#contact">Контакты</a></div></details><span className="location"><MapPin size={16}/>Гродно</span><a className="top-phone" href={`tel:${phone}`}><Phone size={17}/>{phoneDisplay}</a><a href={`tel:${phone}`} className="btn primary top-cta">Позвонить</a></div></header>
 <main>
 <section className="hero"><div className="container">
 <div className="crumbs"><Link href="/">Главная</Link><ChevronRight size={13}/><span>Гродно</span><ChevronRight size={13}/><span>Ремонт кофемашин</span></div>
 <div className="hero-grid">
  <div className="hero-copy">
   <span className="eyebrow coffee-label"><Coffee size={16}/> Выездной ремонт кофемашин</span>
   <h1>Ремонт<br/>кофемашин <em>в Гродно</em></h1>
   <p className="hero-lead">Кофемашина не включается, плохо готовит кофе или протекает? Проведём диагностику, объясним причину и согласуем ремонт на дому.</p>
   <div className="hero-benefits"><span><Home size={20}/> Выезд на дом</span><span><ShieldCheck size={20}/> Согласование работ</span><span><CircleDollarSign size={20}/> Понятная стоимость</span></div>
   <div className="hero-actions"><a href={`tel:${phone}`} className="btn primary"><Phone size={18}/> Связаться с мастером <ArrowRight size={17}/></a><a href="#problems" className="btn outline">Выбрать неисправность</a></div>
   <div className="hero-note hero-microtrust"><Check size={15}/> Заранее уточним модель, проблему и удобное время</div>
  </div>
  
  <aside className="hero-contact" aria-label="Связаться с сервисом"><div className="form-label"><span className="accent-icon"><Phone size={19}/></span><div><h2>Нужен мастер?</h2><p>Опишите проблему по телефону</p></div></div><a className="contact-number" href={`tel:${phone}`}><Phone size={18}/>{phoneDisplay}</a><div className="hero-contact-separator"></div><div className="hero-contact-steps"><div><Check size={16}/> Уточним модель и неисправность</div><div><Check size={16}/> Согласуем возможность выезда</div><div><Check size={16}/> Объясним условия ремонта</div></div><a className="btn primary full" href={`tel:${phone}`}><Phone size={17}/> Позвонить <ArrowRight size={16}/></a><small><ShieldCheck size={14}/> Стоимость согласуется до начала работ</small></aside>
 </div>
 <div className="hero-proofbar"><div><span className="proof-icon"><ShieldCheck size={23}/></span><span><strong>Согласование стоимости</strong><small>До начала ремонта</small></span></div><div><span className="proof-icon"><Home size={23}/></span><span><strong>Выезд к клиенту</strong><small>Дом или офис по согласованию</small></span></div><div><span className="proof-icon"><Settings2 size={23}/></span><span><strong>Работа с разными марками</strong><small>Philips, De’Longhi, Saeco и другие</small></span></div><div><span className="proof-icon"><HeartHandshake size={23}/></span><span><strong>Понятный процесс</strong><small>Диагностика, решение, результат</small></span></div></div>
 </div></section>
 <section className="brand-strip" id="brands"><div className="container brands-inner">
 <div className="brand-heading"><div className="brand-eyebrow">ПОПУЛЯРНЫЕ ПРОИЗВОДИТЕЛИ</div><h2>Ремонт кофемашин разных марок</h2><p>Работаем с разными производителями. Возможность ремонта конкретной модели уточним при обращении.</p></div>
 <div className="brand-list" role="list" aria-label="Производители кофемашин">
  {brands.map((brand)=><div className="brand-logo-card" role="listitem" key={brand}><Link className="brand-service-link" href={brandServicePath(brandSlug(brand))} aria-label={`Ремонт кофемашин ${brand} в Гродно`}><BrandLogo name={brand} slug={brandSlug(brand)} /></Link></div>)}
 </div></div></section>
 <section className="section container issues-section" id="problems">
 <div className="section-heading editorial-heading"><div><span className="eyebrow orange">01 / НАЙДИТЕ СВОЮ ПРОБЛЕМУ</span><h2>Что случилось с кофемашиной?</h2><p>Выберите симптом. Карточка покажет, что стоит проверить, без открытия приложений и навязчивых звонков.</p></div><a href="#diagnostics" className="quiet-arrow">Разбор неисправностей <ArrowRight size={17}/></a></div>
 <div className="problem-grid">{problems.map(({icon:Icon,label,desc})=><a key={label} className="problem-card" href="#diagnostics"><span className="issue-icon"><Icon size={25}/></span><strong>{label}</strong><small>{desc}</small><span className="tiny-arrow"><ArrowUpRight size={15}/></span></a>)}</div>
 </section>
 <section className="section container coffee-showcase" id="types">
 <div className="showcase-heading"><div><span className="eyebrow orange">02 / ВИДЫ ТЕХНИКИ</span><h2>Для каждой кофемашины<br/>свой подход к ремонту</h2></div><p>Рожковые, автоматические, капсульные и встраиваемые системы устроены по-разному. Мы учитываем конструкцию, а не начинаем с замены случайной детали.</p></div>
 <div className="showcase-layout">
   <div className="showcase-image"><div className="showcase-image-copy"><span>CODERA / ГРОДНО</span><strong>Возвращаем привычный вкус кофе</strong><p>Начинаем с диагностики и согласования работ.</p></div></div>
   <div className="showcase-types">{machineTypes.map(({name,detail,icon:Icon},i)=><article className="showcase-type-row" key={name}><span className="showcase-type-num">0{i+1}</span><span className="showcase-type-icon"><Icon size={22}/></span><div><h3>{name}</h3><p>{detail}</p></div></article>)}</div>
 </div>
 </section>
 <section className="section diagnostics-section" id="diagnostics"><div className="container">
 <div className="diagnostic-intro"><div><span className="eyebrow orange">03 / ДИАГНОСТИКА</span><h2>Одна проблема.<br/><em>Несколько возможных причин.</em></h2></div><p>Хороший ремонт начинается с поиска причины, а не с гадания по описанию поломки. Ниже {diagnosticCases.length} распространённых неисправностей, направления диагностики и возможные варианты ремонта.</p></div>
 <div className="compact-fault-grid">{diagnosticCases.map((item,i)=><details key={item.title} className="compact-fault"><summary><span className="fault-no">{String(i+1).padStart(2,"0")}</span><strong>{item.title}</strong><span className="fault-plus" aria-hidden="true">+</span></summary><div className="fault-body"><p><b>Причины:</b> {item.cause}</p><p><b>Диагностика:</b> {item.next}</p><p><b>Решение:</b> {item.solution}</p></div></details>)}</div>
 <div className="diagnostic-footer"><span><ShieldCheck size={20}/> Никакой замены деталей без согласования стоимости</span><a href={`tel:${phone}`} className="btn primary"><Phone size={17}/> Обсудить неисправность</a></div>
 </div></section>
 <CoffeeDiagnosticGuide/>
 <section className="section container brand-error-section" id="error-codes">
 <div className="section-heading"><span className="eyebrow orange">04 / СПРАВОЧНИК ОШИБОК</span><h2>Коды ошибок кофемашин по производителям</h2><p>Выберите марку и найдите сообщение на дисплее. Справочник помогает понять неисправность и безопасные первые действия. Значения зависят от серии и модели; сервисные коды не универсальны.</p></div>
 <ApplianceErrorSearch groups={coffeeSearchGroups} example="E01, Error 8, General Alarm"/>
 <div className="guide-directory-links"><Link href="/spravochnik/kofemashiny/">Открыть полный справочник ошибок <ArrowRight size={16}/></Link><div>{errorBrands.map(b=><Link key={b.slug} href={guidePath(b.slug)}>Ошибки {b.brand}</Link>)}</div></div><p className="error-safety"><AlertTriangle size={20}/> При течи рядом с электрикой, запахе гари или дыме прекратите использование. Не разбирайте корпус и не обходите защитные блокировки.</p>
 </section>
 <section className="container benefit-wrap"><div className="dark-benefits"><div><span className="eyebrow">CODERA</span><h2>Ремонт без лишних сложностей</h2></div><div className="benefit"><Home/><strong>Ремонт на дому</strong><span>По согласованному адресу</span></div><div className="benefit"><ClipboardCheck/><strong>Диагностика</strong><span>Проверка причины поломки</span></div><div className="benefit"><ShieldCheck/><strong>Прозрачные условия</strong><span>Цена до начала работ</span></div><div className="benefit"><HeartHandshake/><strong>Связь с мастером</strong><span>Объясним варианты ремонта</span></div></div></section>
 <section className="section container" id="prices"><div className="codera-price-heading"><div><span className="eyebrow orange">ПРОЗРАЧНАЯ СТОИМОСТЬ</span><h2>Цены на ремонт кофемашин в Гродно</h2><p>Ориентировочная начальная стоимость работ в белорусских рублях. Точную смету согласуем до ремонта.</p></div><a href={`tel:${phone}`} className="btn primary"><Phone size={17}/> Уточнить стоимость</a></div><div className="codera-price-grid">{services.map(([name,price])=><div className="codera-price-row" key={name}><span>{name}</span><strong>{price}</strong></div>)}</div><p className="codera-price-note">Указана стоимость работ без запчастей и расходных материалов. Сложность, модель, условия выезда и диагностики могут влиять на итоговую сумму. Дополнительные работы выполняются после согласования.</p><div className="codera-warranty" id="warranty"><span className="codera-warranty-icon"><ShieldCheck size={36}/></span><div><span className="eyebrow">ГАРАНТИЯ НА ВЫПОЛНЕННЫЕ РАБОТЫ</span><h2>До 24 месяцев</h2><p>Гарантия предусмотрена на все виды выполненных работ. Конкретный срок и объём покрытия зависят от ремонта и использованных деталей и фиксируются при оформлении заказа. При повторном проявлении связанной с ремонтом неисправности свяжитесь с нами для гарантийной проверки.</p></div><a href={`tel:${phone}`} className="btn outline">Уточнить условия</a></div></section>
 <section className="section process-section"><div className="container"><div className="section-heading"><span className="eyebrow orange">ПРОЦЕСС</span><h2>Как проходит ремонт?</h2></div><div className="steps-grid">{steps.map(([n,title,desc])=><div className="step-card" key={n}><span>{n}</span><strong>{title}</strong><p>{desc}</p></div>)}</div></div></section>
 <section className="container section" id="estimate">
   <div className="cost-explain"><div className="cost-intro"><span className="eyebrow">ПОНЯТНАЯ СМЕТА</span><h2>Из чего складывается стоимость ремонта</h2><p>Не называем случайные цены по телефону. После диагностики важно знать причину, объём работ, стоимость деталей и условия гарантии.</p><a className="btn primary" href={`tel:${phone}`}>Обсудить неисправность <ArrowRight size={17}/></a></div><div className="cost-grid">{priceFactors.map(([title,description],i)=><div className="cost-cell" key={title}><span>{String(i+1).padStart(2,"0")}</span><h3>{title}</h3><p>{description}</p></div>)}</div></div>
 </section>
 <section className="container editorial-photo-section" aria-label="Уход и диагностика кофемашин">
  <div className="editorial-photo-photo"><span className="photo-corner">ТОЧНОСТЬ В ДЕТАЛЯХ</span></div>
  <div className="editorial-photo-text"><span className="eyebrow orange">НЕ ТОЛЬКО ПОЧИНИТЬ</span><h2>Чтобы кофемашина работала стабильно, важно устранить причину</h2><p>Слабый напиток, течь, неправильный помол или ошибка на дисплее могут выглядеть похоже, но требовать разных работ. Сначала диагностика, затем понятное объяснение и согласование стоимости.</p><a className="quiet-arrow" href="#estimate">Как формируется цена <ArrowRight size={18}/></a></div>
</section>
 <section className="section care-section" id="care"><div className="container"><div className="care-heading"><div><span className="eyebrow orange">ПОЛЕЗНО ЗНАТЬ</span><h2>Как продлить срок службы кофемашины</h2><p>Несложные действия помогают поддерживать гигиену и исправность техники. Всегда ориентируйтесь на руководство именно вашей модели.</p></div><div className="care-emblem"><Coffee size={45}/></div></div><div className="care-grid">{careItems.map(([title,description],i)=><article className="care-card" key={title}><div className="care-index">{String(i+1).padStart(2,"0")}</div><h3>{title}</h3><p>{description}</p></article>)}</div><div className="safety-note"><AlertTriangle size={23}/><p><strong>Если есть запах гари, дым, искрение или течь рядом с электрикой,</strong> прекратите использование, обесточьте прибор, если это безопасно, и обратитесь к специалисту. Не разбирайте подключённую к сети кофемашину.</p></div></div></section>
 <CoffeeCareGuide/>
 <section className="section container" id="prepare"><div className="prepare-panel"><div><span className="eyebrow orange">ПЕРЕД ОБРАЩЕНИЕМ</span><h2>Что подготовить для диагностики</h2><p>Эти сведения помогут точнее описать неисправность и сократить лишние уточнения.</p></div><ol>{prepareItems.map(text=><li key={text}><span><Check size={17}/></span>{text}</li>)}</ol></div></section>
 <section className="container section"><div className="local-grid"><div><span className="eyebrow orange">ВАШ ГОРОД</span><h2>Выезд по Гродно и ближайшим районам</h2><p>Страница предназначена для клиентов из Гродно. Адрес, модель кофемашины, наличие нужных запчастей и время выезда уточняются индивидуально.</p><div className="districts">{["Центр","Девятовка","Ольшанка","Вишневец","Форты","Погораны"].map(x=><span key={x}><MapPin size={14}/>{x}</span>)}</div></div><div className="local-info"><MapPin size={30}/><h3>Обслуживание на дому</h3><p>Назовите свой адрес. Мы подтвердим возможность выезда и детали обращения.</p><a href={`tel:${phone}`} className="btn primary">Уточнить выезд <ArrowRight size={16}/></a></div></div></section>
 <section className="section faq-section" id="faq"><div className="container faq-grid"><div><span className="eyebrow orange">ОТВЕТЫ НА ВОПРОСЫ</span><h2>Часто спрашивают</h2><p>Без мелкого шрифта и обещаний, которые нельзя проверить.</p></div><div className="faq-list">{faq.map(([q,a])=><details key={q}><summary>{q}<span>+</span></summary><p>{a}</p></details>)}</div></div></section>
 <ManualLibraryLink category="coffee"/><ArticleCards category="coffee" showCover/>
<section className="container section final-section" id="contact"><div className="final-banner"><div className="final-art"><Coffee size={74}/></div><div><span className="eyebrow">CODERA • ГРОДНО</span><h2>Нужен ремонт кофемашины?</h2><p>Позвоните или отправьте SMS с маркой, моделью и описанием неисправности. Согласуем дальнейшие действия.</p></div><div className="codera-contact-actions"><a href={`tel:${phone}`} className="btn primary"><Phone size={17}/> Позвонить сейчас</a><a href={`sms:${phone}`} className="btn outline">Написать SMS</a><a href={`tel:${phone}`} className="codera-contact-number">{phoneDisplay}</a></div></div></section>
 </main><footer className="footer"><div className="container footer-inner"><Link href="/" className="logo"><CoderaWordmark /></Link><p>Ремонт бытовой техники на дому<br/>Страница в разработке</p><a href={`tel:${phone}`}>{phoneDisplay}</a><Link href="/">Все направления</Link></div></footer>
 <div className="codera-mobile-contact" aria-label="Связаться с мастером"><a href={`tel:${phone}`} className="btn primary"><Phone size={19}/> Позвонить</a><a href={`sms:${phone}`} className="btn outline">Написать SMS</a></div>
 </div>}
