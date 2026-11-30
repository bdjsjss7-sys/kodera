import Link from "next/link";
import { notFound } from "next/navigation";
import { MicrowaveDetail } from "@/components/MicrowaveShell";
import { microwaveSymptoms, microwaveSafetyNotice } from "@/lib/microwave-diagnostics";
import { microwaveErrorCodes } from "@/lib/microwave-error-codes";
import { microwavePath, microwaveManuals } from "@/lib/microwave-content";
import { homeCrumb, microwaveCrumb, microwaveErrorPath, microwaveFaultPath, microwaveMetadata } from "@/lib/microwave-routes";

type Props = {params: Promise<{id:string}>};
export const dynamicParams = false;
export function generateStaticParams() {
  return microwaveSymptoms.map(({id})=>({id}));
}

function lookup(id: string) {
  const symptom = microwaveSymptoms.find(s=>s.id===id);
  if (!symptom) notFound();
  return symptom;
}

export async function generateMetadata({params}: Props) {
  const s = lookup((await params).id);
  return microwaveMetadata(`${s.title} — диагностика микроволновой печи`,s.signs.join(" "),microwaveFaultPath(s.id));
}

export default async function Page({params}: Props) {
  const s = lookup((await params).id);
  const related = microwaveSymptoms.filter(x=>s.relatedIds.includes(x.id));
  const codes = microwaveErrorCodes.filter(e=>e.relatedSymptomId===s.id);
  const sections = [
    ["Возможные причины",s.causes],
    ["Что можно проверить самостоятельно",s.safeActions],
    ["Что проверяет мастер",s.professionalChecks],
  ] as const;
  return <MicrowaveDetail title={s.title} description={s.signs.join(" ")} crumbs={[homeCrumb,microwaveCrumb,{name:s.title,path:microwaveFaultPath(s.id)}]}>
    {sections.map(([title,items])=><section key={title}><h2>{title}</h2><ul className="mw-plain">{items.map(text=><li key={text}>{text}</li>)}</ul></section>)}
    <section className="mw-estimate"><h2>Когда прекратить эксплуатацию</h2><p>{s.stopUse}</p><p>{microwaveSafetyNotice}</p></section>
    <section><h2>От чего зависит стоимость</h2><p>{s.costFactors}</p><Link href={`${microwavePath}#prices`}>Перейти к калькулятору</Link></section>
    <section><h2>Связанные признаки и модели</h2><ul className="mw-plain">
      {related.map(x=><li key={x.id}><Link href={microwaveFaultPath(x.id)}>{x.title}</Link></li>)}
      {codes.map(e=><li key={e.id}><Link href={microwaveErrorPath(e.id)}>{e.brand} · {e.code} · {e.applicability}</Link></li>)}
      <li><Link href={microwaveManuals}>Подобрать руководство по модели</Link></li>
    </ul></section>
  </MicrowaveDetail>;
}
