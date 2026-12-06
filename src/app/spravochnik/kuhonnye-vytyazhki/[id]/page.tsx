import Link from "next/link";
import { notFound } from "next/navigation";
import { RangeHoodDetail } from "@/components/RangeHoodShell";
import { rangeHoodErrorCodes, rangeHoodIndicatorKinds } from "@/lib/range-hood-error-codes";
import { rangeHoodModels } from "@/lib/range-hood-catalog";
import { rangeHoodModelsWithManualPaths } from "@/lib/range-hood-library";
import { rangeHoodManuals } from "@/lib/range-hood-content";
import { homeCrumb, rangeHoodCrumb, rangeHoodBrandPath, rangeHoodFaultPath, rangeHoodGuideCrumb, rangeHoodErrorPath, rangeHoodMetadata } from "@/lib/range-hood-routes";

type Props = {params: Promise<{id:string}>};
export const dynamicParams = false;
export function generateStaticParams() {
  return rangeHoodErrorCodes.map(({id})=>({id}));
}

function lookup(id: string) {
  const code = rangeHoodErrorCodes.find(c=>c.id===id);
  if (!code) notFound();
  return code;
}

export async function generateMetadata({params}: Props) {
  const c = lookup((await params).id);
  return rangeHoodMetadata(`${c.brand} ${c.code}: ${c.title} (${c.applicability})`,`${c.brand} ${c.code}: ${c.title}. Применимость: ${c.applicability}. Что можно проверить до обращения.`,rangeHoodErrorPath(c.id));
}

export default async function Page({params}: Props) {
  const c = lookup((await params).id);
  const manuals = rangeHoodModelsWithManualPaths(rangeHoodModels.filter(m=>m.brand===c.brand && c.modelIds?.includes(m.model)));
  return <RangeHoodDetail title={`${c.brand} ${c.code} — ${c.title}`} description={`${rangeHoodIndicatorKinds[c.kind]}. Применимость: ${c.applicability}. Сверьте семейство и обозначение с руководством своей модели.`} crumbs={[homeCrumb,rangeHoodCrumb,rangeHoodGuideCrumb,{name:`${c.brand} ${c.code}`,path:rangeHoodErrorPath(c.id)}]}>
    {([
      [c.kind==="fault"?"Возможные причины":"Что сообщает индикатор",c.causes],
      ["Что можно сделать без разборки",c.safeActions],
      ["Когда нужна проверка специалистом",c.professionalChecks],
    ] as const).map(([title,items])=><section key={title}><h2>{title}</h2><ul className="rh-plain">{items.map(text=><li key={text}>{text}</li>)}</ul></section>)}
    <section><h2>Источники и документация</h2><a href={c.sourceUrl} rel="noreferrer">{c.sourceTitle}</a>{c.manufacturerSourceUrl && <a href={c.manufacturerSourceUrl} rel="noreferrer">Первоисточник, указанный в публикации</a>}</section>
    <div className="rh-related">
      <Link href={rangeHoodBrandPath(c.brand)}>Модели и ошибки {c.brand}</Link>
      {c.relatedSymptomId && <Link href={rangeHoodFaultPath(c.relatedSymptomId)}>Связанный симптом</Link>}
      {manuals.map(m=>m.manualPath && <Link key={m.model} href={m.manualPath}>Руководство {m.model}</Link>)}
      <Link href={rangeHoodManuals}>Найти другое руководство</Link>
    </div>
  </RangeHoodDetail>;
}
