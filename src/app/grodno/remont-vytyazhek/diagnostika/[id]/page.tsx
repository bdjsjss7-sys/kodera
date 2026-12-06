import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { RangeHoodDetail } from "@/components/RangeHoodShell";
import { rangeHoodSymptoms, rangeHoodSafetyNotice } from "@/lib/range-hood-diagnostics";
import { rangeHoodErrorCodes } from "@/lib/range-hood-error-codes";
import { rangeHoodPath, rangeHoodManuals } from "@/lib/range-hood-content";
import { homeCrumb, rangeHoodCrumb, rangeHoodErrorPath, rangeHoodFaultPath, rangeHoodMetadata } from "@/lib/range-hood-routes";

type Props = {params: Promise<{id:string}>};
export const dynamicParams = false;
export function generateStaticParams() {
  return rangeHoodSymptoms.map(({id})=>({id}));
}

function lookup(id: string) {
  const symptom = rangeHoodSymptoms.find(s=>s.id===id);
  if (!symptom) notFound();
  return symptom;
}

export async function generateMetadata({params}: Props) {
  const s = lookup((await params).id);
  return rangeHoodMetadata(`${s.title} — диагностика кухонной вытяжки`,s.signs.join(" "),rangeHoodFaultPath(s.id));
}

export default async function Page({params}: Props) {
  const s = lookup((await params).id);
  const related = rangeHoodSymptoms.filter(x=>s.relatedIds.includes(x.id));
  const codes = rangeHoodErrorCodes.filter(e=>e.relatedSymptomId===s.id);
  const sections = [
    ["Возможные причины",s.causes],
    ["Что можно проверить самостоятельно",s.safeActions],
    ["Что проверяет мастер",s.professionalChecks],
  ] as const;
  return <RangeHoodDetail title={s.title} description={s.signs.join(" ")} crumbs={[homeCrumb,rangeHoodCrumb,{name:s.title,path:rangeHoodFaultPath(s.id)}]}>
    {s.id==="oshibka-filtra" && <div className="rh-media"><Image unoptimized src="/range-hoods/filter-detail.webp" width={627} height={627} alt="Редакционная иллюстрация съёмного фильтра вытяжки"/></div>}
    {sections.map(([title,items])=><section key={title}><h2>{title}</h2><ul className="rh-plain">{items.map(text=><li key={text}>{text}</li>)}</ul></section>)}
    <section className="rh-estimate"><h2>Когда прекратить эксплуатацию</h2><p>{s.stopUse}</p><p>{rangeHoodSafetyNotice}</p></section>
    <section><h2>От чего зависит стоимость</h2><p>{s.costFactors}</p><Link href={`${rangeHoodPath}#prices`}>Перейти к калькулятору</Link></section>
    <section><h2>Связанные признаки и модели</h2><ul className="rh-plain">
      {related.map(x=><li key={x.id}><Link href={rangeHoodFaultPath(x.id)}>{x.title}</Link></li>)}
      {codes.map(e=><li key={e.id}><Link href={rangeHoodErrorPath(e.id)}>{e.brand} · {e.code} · {e.applicability}</Link></li>)}
      <li><Link href={rangeHoodManuals}>Подобрать руководство по модели</Link></li>
    </ul></section>
  </RangeHoodDetail>;
}
