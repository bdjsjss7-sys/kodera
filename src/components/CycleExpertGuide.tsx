import Link from "next/link";
import {AlertTriangle,ArrowRight} from "lucide-react";
import styles from "./CleanerExpertGuide.module.css";

export type CycleScenario = {id:string;title:string;contrast:string;observation:string;diagnosis:string;sources:readonly {title:string;url:string;appliesTo:string}[];article?:string};
const configuration={
  washer:{title:"На каком этапе стиральная машина даёт сбой",manuals:"stiralnye-mashiny",steps:["Набор воды","Стирка и нагрев","Полоскание","Слив и отжим"],source:"https://support.electrolux.co.uk/support-articles/article/electrolux-washing-machine-leaking-water-causes-and-solutions"},
  dryer:{title:"Как различить проблемы сушки и отвода влаги",manuals:"sushilnye-mashiny",steps:["Запуск и вращение","Воздушный поток","Нагрев и удаление влаги","Окончание цикла"],source:"https://support.electrolux.co.uk/support-articles/article/washing-machine-emits-a-burning-smell"},
  dishwasher:{title:"На каком этапе мойки появилась проблема",manuals:"posudomoechnye-mashiny",steps:["Набор воды","Мойка и нагрев","Полоскание и слив","Сушка"],source:"https://support.electrolux.co.uk/support-articles/article/dishwasher-displays-error-code-i30?locale=en-GB"}
} as const;
export type CycleKind=keyof typeof configuration;
export function CycleSafetyNote({kind}:{kind:CycleKind}){
 const c=configuration[kind];
 return <aside className={styles.safety}><AlertTriangle size={22} aria-hidden="true"/><p><strong>Безопасность:</strong> при течи, запахе гари, искрении или срабатывании защитного автомата прекратите эксплуатацию. Отключите питание только если это безопасно; при наличии воды не касайтесь мокрого прибора или розетки. {kind!=="dryer"&&"При течи перекройте подачу воды, если доступ безопасен. "}Не запускайте повторно для проверки, не вскрывайте корпус и не обходите защиту. <a href={c.source} rel="noopener noreferrer">Рекомендации производителя Electrolux</a>.</p></aside>
}
export function CycleExpertGuide({kind,scenarios}:{kind:CycleKind;scenarios:readonly CycleScenario[]}){
 const c=configuration[kind];
 return <section id="expert-guide" className={`washer-container washer-section washer-tone-light ${styles.section}`} aria-labelledby="expert-guide-heading">
 <div className={styles.intro}><div><h2 id="expert-guide-heading">{c.title}</h2><p>Сравните уже наблюдавшиеся признаки и назовите этап остановки. Последовательность условная: конкретная программа может повторять или пропускать этапы.</p></div><Link href={"/instrukcii/"+c.manuals+"/"} className={styles.link}>Руководства по моделям <ArrowRight size={17}/></Link></div>
 <ol className="washer-districts" aria-label="Основные этапы программы">{c.steps.map(step=><li key={step} style={{listStyle:"none"}}><span>{step}</span></li>)}</ol>
 <CycleSafetyNote kind={kind}/>
 <div className={styles.grid}>{scenarios.map((item,i)=><details key={item.id} id={item.id} className={styles.card} open={i===0}><summary><h3>{item.title}</h3><span aria-hidden="true">+</span></summary><div className={styles.body}><p>{item.contrast}</p><dl><dt>Что сообщить мастеру</dt><dd>{item.observation}</dd><dt>Что различают при диагностике</dt><dd>{item.diagnosis}</dd></dl><ul className={styles.sources}>{item.sources.map(s=><li key={s.url}><a href={s.url} rel="noopener noreferrer">{s.title}</a><span>{s.appliesTo}</span></li>)}</ul>{item.article&&<Link className={styles.link} href={"/poleznoe/"+item.article+"/"}>Подробнее о симптоме <ArrowRight size={15}/></Link>}</div></details>)}</div>
 </section>
}
