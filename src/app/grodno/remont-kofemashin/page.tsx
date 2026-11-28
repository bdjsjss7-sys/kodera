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
const faq=[
 ["Можно ли отремонтировать кофемашину на дому?","Многие неисправности можно устранить на месте. Если потребуется оборудование мастерской, специалист заранее объяснит причину и варианты дальнейшей работы."],
 ["Сколько стоит ремонт кофемашины?","Цена зависит от модели, причины неисправности, сложности работ и необходимых деталей. Стоимость согласовывается после диагностики, до начала ремонта."],
 ["Какие марки кофемашин вы обслуживаете?","В перечне — De’Longhi, Philips, Saeco, Bosch, Siemens, Jura, Nivona, Krups, Melitta и другие. Возможность ремонта конкретной модели уточняется при обращении."],
 ["Сколько времени занимает ремонт?","Это зависит от неисправности и наличия запчастей. Срок специалист уточнит после диагностики."],
 ["Можно ли вызвать мастера по Гродно?","Да, оставьте обращение по телефону. Адрес и возможность выезда согласуем перед назначением мастера."],
 ["Есть ли гарантия?","Условия гарантии зависят от выполненных работ и оформляются при заказе. Срок и покрытие уточняются до ремонта."]
];
function Machine(){return <div className="machine-photo-wrap">
  <img className="machine-photo" src="https://images.pexels.com/photos/13096241/pexels-photo-13096241.jpeg?auto=compress&cs=tinysrgb&w=1400" alt="Автоматическая кофемашина готовит свежий эспрессо на кухне" loading="eager" />
  <span className="coffee-light" aria-hidden="true"/>
  <div className="machine-photo-caption"><Coffee size={15}/> Ремонт и обслуживание кофемашин</div>
 </div>}
export default function CoffeePage(){return <div className="coffee-page">
 <header className="topbar"><div className="container top-inner"><Link className="logo" href="/"><span className="logo-mark">C</span>Codera</Link><span className="top-sub">Выездной сервис<br/>бытовой техники</span><nav aria-label="Основное меню"><a href="#problems">Неисправности</a><a href="#brands">Бренды</a><a href="#prices">Стоимость</a><a href="#faq">Вопросы</a></nav><span className="location"><MapPin size={16}/>Гродно</span><a className="top-phone" href={`tel:${phone}`}><Phone size={17}/>{phoneDisplay}</a><a href={`tel:${phone}`} className="btn primary top-cta">Позвонить</a></div></header>
 <main>
 <section className="hero"><div className="container">
 <div className="crumbs"><Link href="/">Главная</Link><ChevronRight size={13}/><span>Гродно</span><ChevronRight size={13}/><span>Ремонт кофемашин</span></div>
 <div className="hero-grid"><div className="hero-copy"><span className="eyebrow coffee-label"><Coffee size={16}/> Профессиональный ремонт на дому</span><h1>Ремонт кофемашин <em>в Гродно</em></h1><p className="hero-lead">Диагностика, ремонт и обслуживание кофемашин с выездом на дом или в офис. Поможем найти причину поломки и вернуть привычный вкус кофе.</p>
 <div className="hero-benefits"><span><Home size={20}/>На дому</span><span><ShieldCheck size={20}/>Условия гарантии</span><span><CircleDollarSign size={20}/>Цена до ремонта</span></div>
 <div className="hero-actions"><a href={`tel:${phone}`} className="btn primary"><Phone size={18}/> Вызвать мастера <ArrowRight size={17}/></a><a href="#prices" className="btn outline">Узнать стоимость</a></div><p className="hero-note"><Check size={15}/> Звонок напрямую по номеру Codera</p></div>
 <div className="hero-visual"><div className="light-glow"/><Machine/><div className="floating-note"><Clock3 size={24}/><div><strong>Выезд на дом</strong><small>Время согласуем по телефону</small></div></div></div>
 <div className="hero-contact"><div className="form-label"><span className="accent-icon"><Phone size={19}/></span><div><h2>Быстрая заявка</h2><p>Уточним неисправность и время выезда</p></div></div><div className="contact-number"><Phone size={18}/>{phoneDisplay}</div><p className="contact-hint">Свяжитесь с нами напрямую. Онлайн-форма будет доступна после подключения системы заявок.</p><a className="btn primary full" href={`tel:${phone}`}><Phone size={17}/> Позвонить мастеру</a><small><ShieldCheck size={14}/> Без регистрации и лишних шагов</small></div></div>
 </div></section>
 <section className="brand-strip" id="brands"><div className="container brands-inner"><span>Обслуживаем<br/>кофемашины разных марок</span><div className="brand-list">{brands.map((b)=><span key={b}>{b}</span>)}</div></div></section>
 <section className="section container" id="problems"><div className="section-heading"><span className="eyebrow orange">ДИАГНОСТИКА</span><h2>Что случилось с вашей кофемашиной?</h2><p>Выберите похожий симптом или расскажите мастеру, что происходит с вашей кофемашиной.</p></div><div className="problem-grid">{problems.map(({icon:Icon,label,desc})=><a key={label} className="problem-card" href={`tel:${phone}`}><Icon size={27}/><strong>{label}</strong><small>{desc}</small><span className="tiny-arrow"><ArrowUpRight size={15}/></span></a>)}</div></section>
 <section className="container"><div className="dark-benefits"><div><span className="eyebrow">CODERA</span><h2>Ремонт без лишних сложностей</h2></div><div className="benefit"><Home/><strong>Ремонт на дому</strong><span>По согласованному адресу</span></div><div className="benefit"><ClipboardCheck/><strong>Диагностика</strong><span>Проверка причины поломки</span></div><div className="benefit"><ShieldCheck/><strong>Прозрачные условия</strong><span>Цена до начала работ</span></div><div className="benefit"><HeartHandshake/><strong>Связь с мастером</strong><span>Объясним варианты ремонта</span></div></div></section>
 <section className="section container" id="prices"><div className="split-section"><div className="price-panel"><span className="eyebrow orange">БЕЗ НЕОЖИДАННЫХ ДОПЛАТ</span><h2>Стоимость ремонта кофемашин</h2><p>Стоимость зависит от модели и характера неисправности. Согласовываем цену до начала работ, чтобы вы понимали, за что платите.</p><div className="prices">{services.map(([name,price])=><div key={name}><span>{name}</span><strong>{price}</strong></div>)}</div><a href={`tel:${phone}`} className="text-link">Уточнить стоимость <ArrowRight size={17}/></a></div><div className="feature-photo"><div className="coffee-bean-art" role="img" aria-label="Приготовление свежего эспрессо"/><div className="photo-message"><span className="eyebrow">КОФЕ СНОВА ДОЛЖЕН БЫТЬ ВКУСНЫМ</span><h3>Бережно к технике. Внимательно к деталям.</h3><p>Проверяем неисправность, объясняем варианты ремонта и согласовываем дальнейшие действия.</p></div></div></div></section>
 <section className="section process-section"><div className="container"><div className="section-heading"><span className="eyebrow orange">ПРОЦЕСС</span><h2>Как проходит ремонт?</h2></div><div className="steps-grid">{steps.map(([n,title,desc])=><div className="step-card" key={n}><span>{n}</span><strong>{title}</strong><p>{desc}</p></div>)}</div></div></section>
 <section className="container section"><div className="local-grid"><div><span className="eyebrow orange">ВАШ ГОРОД</span><h2>Выезд по Гродно и ближайшим районам</h2><p>Страница предназначена для клиентов из Гродно. Адрес, модель кофемашины, наличие нужных запчастей и время выезда уточняются индивидуально.</p><div className="districts">{["Центр","Девятовка","Ольшанка","Вишневец","Форты","Погораны"].map(x=><span key={x}><MapPin size={14}/>{x}</span>)}</div></div><div className="local-info"><MapPin size={30}/><h3>Обслуживание на дому</h3><p>Назовите свой адрес. Мы подтвердим возможность выезда и детали обращения.</p><a href={`tel:${phone}`} className="btn primary">Уточнить выезд <ArrowRight size={16}/></a></div></div></section>
 <section className="section faq-section" id="faq"><div className="container faq-grid"><div><span className="eyebrow orange">ОТВЕТЫ НА ВОПРОСЫ</span><h2>Часто спрашивают</h2><p>Без мелкого шрифта и обещаний, которые нельзя проверить.</p></div><div className="faq-list">{faq.map(([q,a])=><details key={q}><summary>{q}<span>+</span></summary><p>{a}</p></details>)}</div></div></section>
 <section className="container section final-section"><div className="final-banner"><div className="final-art"><Coffee size={74}/></div><div><span className="eyebrow">CODERA • ГРОДНО</span><h2>Нужен ремонт кофемашины?</h2><p>Позвоните, расскажите о неисправности и согласуйте дальнейшие действия.</p></div><a href={`tel:${phone}`} className="btn primary">Позвонить сейчас <ArrowRight size={18}/></a></div></section>
 </main><footer className="footer"><div className="container footer-inner"><Link href="/" className="logo"><span className="logo-mark">C</span>Codera</Link><p>Ремонт бытовой техники на дому<br/>Страница в разработке</p><a href={`tel:${phone}`}>{phoneDisplay}</a><Link href="/">Все направления</Link></div></footer>
 </div>}
