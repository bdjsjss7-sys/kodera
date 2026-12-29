import Link from "next/link";
import { ArrowRight, BookOpen, AlertTriangle } from "lucide-react";
import { coffeeContrasts, coffeeCareMethods, coffeeEvidence } from "@/lib/expert-content/coffee";
import styles from "./coffee.module.css";

const articleByScenario: Readonly<Record<string, string>> = {strength:"coffee-weak-watery",flow:"coffee-no-flow",tray:"coffee-water-in-tray",milk:"coffee-milk-no-foam","manual-flow":"coffee-types-diagnostics",capsule:"coffee-types-diagnostics"};

export function CoffeeDiagnosticGuide() {
  return <section className={`section container ${styles.expert}`} id="diagnostic-guide" aria-labelledby="coffee-guide-heading">
    <div className={styles.expertIntro}>
      <div><h2 id="coffee-guide-heading">Как различить похожие неисправности</h2><p>Один симптом может относиться к разным узлам. Сравните то, что уже заметили, и расскажите мастеру: это поможет выбрать направление диагностики.</p></div>
      <Link href="/spravochnik/kofemashiny/" className={styles.expertLink}>Справочник ошибок <ArrowRight size={17}/></Link>
    </div>
    <aside className={styles.expertSafety}><AlertTriangle size={22} aria-hidden="true"/><p><strong>Есть течь под корпусом, дым, запах гари или искрение?</strong> Прекратите эксплуатацию, отключите питание, если это безопасно, и не запускайте прибор ради проверки.</p></aside>
    <div className={styles.expertContents} aria-label="Сценарии диагностики">{coffeeContrasts.map(item=><a key={item.id} href={`#coffee-${item.id}`}>{item.title}</a>)}</div>
    <div className={styles.expertGrid}>{coffeeContrasts.map(item=><article key={item.id} className={styles.expertCard} id={`coffee-${item.id}`}>
      <h3>{item.title}</h3><p className={styles.expertSignals}>{item.signals}</p>
      <dl><dt>Что сообщить мастеру</dt><dd>{item.observation}</dd><dt>Что различают при диагностике</dt><dd>{item.diagnosis}</dd></dl>
      <details className={styles.expertSource}><summary>Документация и применимость</summary><ul>{item.sources.map(key=><li key={key}><a href={coffeeEvidence[key].url} rel="noopener noreferrer">{coffeeEvidence[key].name}</a><span>{coffeeEvidence[key].scope}</span></li>)}</ul><p>Источник относится к указанным моделям. Описание диагностики — редакционное пояснение, не заключение о неисправности.</p></details>{articleByScenario[item.id]&&<p><Link className={styles.expertLink} href={`/poleznoe/${articleByScenario[item.id]}/`}>Подробнее о симптоме <ArrowRight size={15}/></Link></p>}
    </article>)}</div>
  </section>;
}

export function CoffeeCareGuide() {
  return <section className={`section container ${styles.expert}`} id="maintenance-guide" aria-labelledby="coffee-maintenance-heading">
    <div className={styles.expertIntro}><div><h2 id="coffee-maintenance-heading">Чем отличаются четыре вида обслуживания</h2><p>Средства и программы решают разные задачи. Не заменяйте одну процедуру другой и не запускайте очистку при признаках опасной неисправности.</p></div><Link href="/instrukcii/kofemashiny/" className={styles.expertLink}><BookOpen size={19}/> Найти руководство</Link></div>
    <div className={styles.expertGrid}>{coffeeCareMethods.map(item=><article key={item.title} className={styles.expertCard}><h3>{item.title}</h3><dl><dt>Назначение</dt><dd>{item.purpose}</dd><dt>Когда требуется</dt><dd>{item.when}</dd><dt>Ограничение</dt><dd>{item.limit}</dd></dl><a className={styles.expertLink} href={coffeeEvidence[item.source].url} rel="noopener noreferrer">Документация: {coffeeEvidence[item.source].name}</a></article>)}</div>
    <p className={styles.expertNote}>Периодичность, средство и порядок ухода определяются руководством конкретной модели. Если после предусмотренного обслуживания симптом сохраняется, нужен поиск причины, а не повторение процедуры.</p>
  </section>;
}
