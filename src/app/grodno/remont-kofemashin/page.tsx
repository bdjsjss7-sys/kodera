import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Phone, MapPin, Clock3, ShieldCheck, BadgeCheck, CircleDollarSign, Wrench, Droplets, Coffee, Settings2, AlertTriangle, Check, Plug, Thermometer, Volume2, Star, ArrowUpRight, Home, ClipboardCheck, CalendarDays, ChevronRight, HelpCircle, HeartHandshake, Sparkles } from "lucide-react";
import {phone,phoneDisplay} from "@/lib/catalog";
export const metadata: Metadata = {
 title:"Ремонт кофемашин в Гродно — выезд на дом",
 description:"Ремонт и обслуживание кофемашин в Гродно. Типовые неисправности, марки кофемашин, порядок работ, согласование стоимости. Телефон +375 (29) 529-36-44.",
 alternates:{canonical:"/grodno/remont-kofemashin/"}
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
const brands=["De’Longhi","Philips","Saeco","Bosch","Siemens","Jura","Nivona","Krups","Melitta","Polaris"];
const services=[
 ["Диагностика","По результатам проверки"],
 ["Чистка и декальцинация","По состоянию кофемашины"],
 ["Ремонт кофемолки","После диагностики"],
 ["Ремонт гидросистемы","После диагностики"],
 ["Замена уплотнений","После осмотра"],
 ["Ремонт электроники","По характеру неисправности"]
];
const steps=[
 ["01","Заявка","Расскажите, что случилось с кофемашиной"],
 ["02","Согласование","Уточняем модель, адрес и удобное время"],
 ["03","Диагностика","Мастер определяет причину неисправности"],
 ["04","Стоимость","Согласовываем работы и цену до ремонта"],
 ["05","Результат","Выполняем ремонт и объясняем результат"]
];
const machineTypes=[
 {name:"Автоматические",detail:"Кофемашины со встроенной кофемолкой и автоматическим приготовлением напитков.",icon:Coffee},
 {name:"Рожковые",detail:"Модели с холдером, помпой, бойлером или термоблоком.",icon:Settings2},
 {name:"Капсульные",detail:"Компактные системы с капсулами, помпой и узлом прокалывания.",icon:Droplets},
 {name:"Встраиваемые",detail:"Кофемашины, интегрированные в кухонный гарнитур. Возможность выезда уточняется.",icon:Home}
];
const diagnosticCases=[
 {title:"Кофе стал слабым",cause:"Возможны износ жерновов, ошибки дозировки, состояние заварочного узла или настройки.",next:"Проверяем фактическую дозу, помол, состояние заварочного механизма и пролив."},
 {title:"Вода остаётся в поддоне",cause:"Причина может быть в уплотнениях, соединениях или штатном сбросе воды.",next:"Находим источник влаги и проверяем гидросистему под нагрузкой."},
 {title:"Кофемашина не запускается",cause:"Проверке подлежат питание, кнопки, цепи защиты и электронный модуль.",next:"После внешней проверки выполняется диагностика цепей питания и управления."},
 {title:"На дисплее ошибка",cause:"Код зависит от производителя и модели. Одинаковое сообщение не всегда означает одну и ту же поломку.",next:"Уточняем точную модель и текст ошибки, затем проводим проверку узла."}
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
 "Если машина протекает или пахнет горелым, отключите питание и не включайте повторно.",
 "Освободите место вокруг прибора и сохраните комплектующие, которые уже снимали.",
 "Сообщите, проводилась ли ранее чистка, ремонт или замена деталей."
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
 ["Есть ли гарантия?","Условия гарантии зависят от выполненных работ и оформляются при заказе. Срок и покрытие уточняются до ремонта."]
];
function Machine(){return <div className="premium-machine-scene">
  <img className="premium-machine-image" src="https://images.pexels.com/photos/31918436/pexels-photo-31918436.jpeg?auto=compress&cs=tinysrgb&w=2000" alt="Современная кофемашина с чашками кофе в домашней кухне" fetchPriority="high" />
  <span className="premium-image-filter" aria-hidden="true"/>
  <div className="premium-image-tag"><span className="tag-dot"/> КОФЕМАШИНЫ · СЕРВИС НА ДОМУ</div>
 </div>}
export default function CoffeePage(){return <div className="coffee-page">
 <header className="topbar"><div className="container top-inner"><Link className="logo" href="/"><span className="logo-mark">C</span>Codera</Link><span className="top-sub">Выездной сервис<br/>бытовой техники</span><nav aria-label="Основное меню"><a href="#problems">Неисправности</a><a href="#brands">Бренды</a><a href="#prices">Стоимость</a><a href="#care">Уход</a><a href="#faq">Вопросы</a></nav><span className="location"><MapPin size={16}/>Гродно</span><a className="top-phone" href={`tel:${phone}`}><Phone size={17}/>{phoneDisplay}</a><a href={`tel:${phone}`} className="btn primary top-cta">Позвонить</a></div></header>
 <main>
 <section className="hero"><div className="container">
 <div className="crumbs"><Link href="/">Главная</Link><ChevronRight size={13}/><span>Гродно</span><ChevronRight size={13}/><span>Ремонт кофемашин</span></div>
 <div className="hero-grid">
  <div className="hero-copy">
   <span className="eyebrow coffee-label"><Coffee size={16}/> Выездной ремонт бытовой техники</span>
   <h1>Ремонт кофемашин <em>в Гродно</em></h1>
   <p className="hero-lead">Кофемашина не включается, плохо готовит кофе или протекает? Проведём диагностику, объясним причину и согласуем ремонт на дому.</p>
   <div className="hero-benefits"><span><Home size={20}/> Выезд на дом</span><span><ShieldCheck size={20}/> Согласование работ</span><span><CircleDollarSign size={20}/> Понятная стоимость</span></div>
   <div className="hero-actions"><a href={`tel:${phone}`} className="btn primary"><Phone size={18}/> Связаться с мастером <ArrowRight size={17}/></a><a href="#problems" className="btn outline">Выбрать неисправность</a></div>
   <div className="hero-note hero-microtrust"><Check size={15}/> Заранее уточним модель, проблему и удобное время</div>
  </div>
  <div className="hero-visual" aria-hidden="true"><Machine/></div>
  <aside className="hero-contact" aria-label="Связаться с сервисом"><div className="form-label"><span className="accent-icon"><Phone size={19}/></span><div><h2>Нужен мастер?</h2><p>Опишите проблему по телефону</p></div></div><a className="contact-number" href={`tel:${phone}`}><Phone size={18}/>{phoneDisplay}</a><div className="hero-contact-separator"></div><div className="hero-contact-steps"><div><Check size={16}/> Уточним модель и неисправность</div><div><Check size={16}/> Согласуем возможность выезда</div><div><Check size={16}/> Объясним условия ремонта</div></div><a className="btn primary full" href={`tel:${phone}`}><Phone size={17}/> Позвонить <ArrowRight size={16}/></a><small><ShieldCheck size={14}/> Стоимость согласуется до начала работ</small></aside>
 </div>
 <div className="hero-proofbar"><div><span className="proof-icon"><ShieldCheck size={23}/></span><span><strong>Согласование стоимости</strong><small>До начала ремонта</small></span></div><div><span className="proof-icon"><Home size={23}/></span><span><strong>Выезд к клиенту</strong><small>Дом или офис по согласованию</small></span></div><div><span className="proof-icon"><Settings2 size={23}/></span><span><strong>Работа с разными марками</strong><small>Philips, De’Longhi, Saeco и другие</small></span></div><div><span className="proof-icon"><HeartHandshake size={23}/></span><span><strong>Понятный процесс</strong><small>Диагностика, решение, результат</small></span></div></div>
 </div></section>
 <section className="brand-strip" id="brands"><div className="container brands-inner">
 <div className="brand-heading"><div className="brand-eyebrow">ПОПУЛЯРНЫЕ ПРОИЗВОДИТЕЛИ</div><h2>Ремонт кофемашин разных марок</h2><p>Уточним модель и возможность обслуживания при обращении.</p></div>
 <div className="brand-list">
 <div className="brand-logo-card" title="De’Longhi"><span className="brand-wordmark delonghi">De’Longhi</span></div>
 <div className="brand-logo-card" title="Philips"><img src="https://cdn.simpleicons.org/philips/FFFFFF" alt="Philips" loading="lazy"/><span className="brand-logo-fallback">PHILIPS</span></div>
 <div className="brand-logo-card" title="Saeco"><span className="brand-wordmark saeco">Saeco</span></div>
 <div className="brand-logo-card" title="Bosch"><img src="https://cdn.simpleicons.org/bosch/FFFFFF" alt="Bosch" loading="lazy"/><span className="brand-logo-fallback">BOSCH</span></div>
 <div className="brand-logo-card" title="Siemens"><img src="https://cdn.simpleicons.org/siemens/FFFFFF" alt="Siemens" loading="lazy"/><span className="brand-logo-fallback">SIEMENS</span></div>
 <div className="brand-logo-card" title="Jura"><span className="brand-wordmark jura">JURA</span></div>
 <div className="brand-logo-card" title="Nivona"><span className="brand-wordmark nivona">NIVONA</span></div>
 <div className="brand-logo-card" title="Krups"><span className="brand-wordmark krups">KRUPS</span></div>
 <div className="brand-logo-card" title="Melitta"><span className="brand-wordmark melitta">Melitta</span></div>
 <div className="brand-logo-card" title="Polaris"><span className="brand-wordmark polaris">POLARIS</span></div>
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
 <div className="diagnostic-intro"><div><span className="eyebrow orange">03 / ДИАГНОСТИКА</span><h2>Одна проблема.<br/><em>Несколько возможных причин.</em></h2></div><p>Хороший ремонт начинается с поиска причины, а не с гадания по описанию поломки. Ниже несколько типичных ситуаций и порядок профессиональной проверки.</p></div>
 <div className="case-grid">{diagnosticCases.map((item,i)=><article key={item.title} className="case-card"><div className="case-top"><span className="case-mark">0{i+1}</span><h3>{item.title}</h3></div><div className="case-description"><span>Возможная причина</span><p>{item.cause}</p></div><div className="case-description case-check"><span><Check size={15}/> Что проверяем</span><p>{item.next}</p></div></article>)}</div>
 <div className="diagnostic-footer"><span><ShieldCheck size={20}/> Никакой замены деталей без согласования стоимости</span><a href={`tel:${phone}`} className="btn primary"><Phone size={17}/> Обсудить неисправность</a></div>
 </div></section>
 <section className="container benefit-wrap"><div className="dark-benefits"><div><span className="eyebrow">CODERA</span><h2>Ремонт без лишних сложностей</h2></div><div className="benefit"><Home/><strong>Ремонт на дому</strong><span>По согласованному адресу</span></div><div className="benefit"><ClipboardCheck/><strong>Диагностика</strong><span>Проверка причины поломки</span></div><div className="benefit"><ShieldCheck/><strong>Прозрачные условия</strong><span>Цена до начала работ</span></div><div className="benefit"><HeartHandshake/><strong>Связь с мастером</strong><span>Объясним варианты ремонта</span></div></div></section>
 <section className="section container" id="prices"><div className="split-section"><div className="price-panel"><span className="eyebrow orange">БЕЗ НЕОЖИДАННЫХ ДОПЛАТ</span><h2>Стоимость ремонта кофемашин</h2><p>Стоимость зависит от модели и характера неисправности. Согласовываем цену до начала работ, чтобы вы понимали, за что платите.</p><div className="prices">{services.map(([name,price])=><div key={name}><span>{name}</span><strong>{price}</strong></div>)}</div><a href={`tel:${phone}`} className="text-link">Уточнить стоимость <ArrowRight size={17}/></a></div><div className="feature-photo"><div className="coffee-bean-art" role="img" aria-label="Приготовление свежего эспрессо"/><div className="photo-message"><span className="eyebrow">КОФЕ СНОВА ДОЛЖЕН БЫТЬ ВКУСНЫМ</span><h3>Бережно к технике. Внимательно к деталям.</h3><p>Проверяем неисправность, объясняем варианты ремонта и согласовываем дальнейшие действия.</p></div></div></div></section>
 <section className="section process-section"><div className="container"><div className="section-heading"><span className="eyebrow orange">ПРОЦЕСС</span><h2>Как проходит ремонт?</h2></div><div className="steps-grid">{steps.map(([n,title,desc])=><div className="step-card" key={n}><span>{n}</span><strong>{title}</strong><p>{desc}</p></div>)}</div></div></section>
 <section className="container section" id="estimate">
   <div className="cost-explain"><div className="cost-intro"><span className="eyebrow">ПОНЯТНАЯ СМЕТА</span><h2>Из чего складывается стоимость ремонта</h2><p>Не называем случайные цены по телефону. После диагностики важно знать причину, объём работ, стоимость деталей и условия гарантии.</p><a className="btn primary" href={`tel:${phone}`}>Обсудить неисправность <ArrowRight size={17}/></a></div><div className="cost-grid">{priceFactors.map(([title,description],i)=><div className="cost-cell" key={title}><span>{String(i+1).padStart(2,"0")}</span><h3>{title}</h3><p>{description}</p></div>)}</div></div>
 </section>
 <section className="container editorial-photo-section" aria-label="Уход и диагностика кофемашин">
  <div className="editorial-photo-photo"><span className="photo-corner">ТОЧНОСТЬ В ДЕТАЛЯХ</span></div>
  <div className="editorial-photo-text"><span className="eyebrow orange">НЕ ТОЛЬКО ПОЧИНИТЬ</span><h2>Чтобы кофемашина работала стабильно, важно устранить причину</h2><p>Слабый напиток, течь, неправильный помол или ошибка на дисплее могут выглядеть похоже, но требовать разных работ. Сначала диагностика, затем понятное объяснение и согласование стоимости.</p><a className="quiet-arrow" href="#estimate">Как формируется цена <ArrowRight size={18}/></a></div>
</section>
 <section className="section care-section" id="care"><div className="container"><div className="care-heading"><div><span className="eyebrow orange">ПОЛЕЗНО ЗНАТЬ</span><h2>Как продлить срок службы кофемашины</h2><p>Несложные действия помогают поддерживать гигиену и исправность техники. Всегда ориентируйтесь на руководство именно вашей модели.</p></div><div className="care-emblem"><Coffee size={45}/></div></div><div className="care-grid">{careItems.map(([title,description],i)=><article className="care-card" key={title}><div className="care-index">{String(i+1).padStart(2,"0")}</div><h3>{title}</h3><p>{description}</p></article>)}</div><div className="safety-note"><AlertTriangle size={23}/><p><strong>Если есть запах гари, дым, искрение или течь рядом с электрикой,</strong> прекратите использование, обесточьте прибор, если это безопасно, и обратитесь к специалисту. Не разбирайте подключённую к сети кофемашину.</p></div></div></section>
 <section className="section container" id="prepare"><div className="prepare-panel"><div><span className="eyebrow orange">ПЕРЕД ОБРАЩЕНИЕМ</span><h2>Что подготовить для диагностики</h2><p>Эти сведения помогут точнее описать неисправность и сократить лишние уточнения.</p></div><ol>{prepareItems.map(text=><li key={text}><span><Check size={17}/></span>{text}</li>)}</ol></div></section>
 <section className="container section"><div className="local-grid"><div><span className="eyebrow orange">ВАШ ГОРОД</span><h2>Выезд по Гродно и ближайшим районам</h2><p>Страница предназначена для клиентов из Гродно. Адрес, модель кофемашины, наличие нужных запчастей и время выезда уточняются индивидуально.</p><div className="districts">{["Центр","Девятовка","Ольшанка","Вишневец","Форты","Погораны"].map(x=><span key={x}><MapPin size={14}/>{x}</span>)}</div></div><div className="local-info"><MapPin size={30}/><h3>Обслуживание на дому</h3><p>Назовите свой адрес. Мы подтвердим возможность выезда и детали обращения.</p><a href={`tel:${phone}`} className="btn primary">Уточнить выезд <ArrowRight size={16}/></a></div></div></section>
 <section className="section faq-section" id="faq"><div className="container faq-grid"><div><span className="eyebrow orange">ОТВЕТЫ НА ВОПРОСЫ</span><h2>Часто спрашивают</h2><p>Без мелкого шрифта и обещаний, которые нельзя проверить.</p></div><div className="faq-list">{faq.map(([q,a])=><details key={q}><summary>{q}<span>+</span></summary><p>{a}</p></details>)}</div></div></section>
 <section className="container section final-section"><div className="final-banner"><div className="final-art"><Coffee size={74}/></div><div><span className="eyebrow">CODERA • ГРОДНО</span><h2>Нужен ремонт кофемашины?</h2><p>Позвоните, расскажите о неисправности и согласуйте дальнейшие действия.</p></div><a href={`tel:${phone}`} className="btn primary">Позвонить сейчас <ArrowRight size={18}/></a></div></section>
 </main><footer className="footer"><div className="container footer-inner"><Link href="/" className="logo"><span className="logo-mark">C</span>Codera</Link><p>Ремонт бытовой техники на дому<br/>Страница в разработке</p><a href={`tel:${phone}`}>{phoneDisplay}</a><Link href="/">Все направления</Link></div></footer>
 </div>}
