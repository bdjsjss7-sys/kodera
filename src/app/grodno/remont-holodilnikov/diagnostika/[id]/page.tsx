import Link from "next/link";
import { notFound } from "next/navigation";
import { RefrigeratorDetail } from "@/components/RefrigeratorShell";
import { refrigeratorSymptoms } from "@/lib/refrigerator-diagnostics";
import { refrigeratorErrorCodes } from "@/lib/refrigerator-error-codes";
import { refrigeratorPath, refrigeratorManuals } from "@/lib/refrigerator-content";
import { homeCrumb, refrigeratorCrumb, refrigeratorErrorPath, refrigeratorFaultPath, refrigeratorMetadata } from "@/lib/refrigerator-routes";

type Props = {params: Promise<{id:string}>};
export const dynamicParams = false;
export function generateStaticParams() {
  return refrigeratorSymptoms.map(({id})=>({id}));
}

function lookup(id: string) {
  const symptom = refrigeratorSymptoms.find(s=>s.id===id);
  if (!symptom) notFound();
  return symptom;
}

export async function generateMetadata({params}: Props) {
  const s = lookup((await params).id);
  return refrigeratorMetadata(`${s.title} — диагностика холодильника`,s.signs.join(" "),refrigeratorFaultPath(s.id));
}

export default async function Page({params}: Props) {
  const s = lookup((await params).id);
  const related = refrigeratorSymptoms.filter(x=>s.relatedIds.includes(x.id));
  const codes = refrigeratorErrorCodes.filter(e=>e.relatedSymptomId===s.id);
  const sections = [
    ["Возможные причины",s.causes],
    ["Что можно проверить самостоятельно",s.safeActions],
    ["Что проверяет мастер",s.professionalChecks],
  ] as const;
  return <RefrigeratorDetail title={s.title} description={s.signs.join(" ")} crumbs={[homeCrumb,refrigeratorCrumb,{name:s.title,path:refrigeratorFaultPath(s.id)}]}>
    {sections.map(([title,items])=><section key={title}><h2>{title}</h2><ul className="fr-plain">{items.map(text=><li key={text}>{text}</li>)}</ul></section>)}
    <section className="fr-estimate"><h2>Когда прекратить эксплуатацию</h2><p>{s.stopUse}</p></section>
    <section><h2>От чего зависит стоимость</h2><p>{s.costFactors}</p><Link href={`${refrigeratorPath}#prices`}>Перейти к калькулятору</Link></section>
    <section><h2>Связанные признаки и модели</h2><ul className="fr-plain">
      {related.map(x=><li key={x.id}><Link href={refrigeratorFaultPath(x.id)}>{x.title}</Link></li>)}
      {codes.map(e=><li key={e.id}><Link href={refrigeratorErrorPath(e.id)}>{e.brand} · {e.code} · {e.applicability}</Link></li>)}
      <li><Link href={refrigeratorManuals}>Подобрать руководство по модели</Link></li>
    </ul></section>
  </RefrigeratorDetail>;
}
