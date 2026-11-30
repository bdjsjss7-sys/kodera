import Link from "next/link";
import { notFound } from "next/navigation";
import { MicrowaveDetail } from "@/components/MicrowaveShell";
import { microwaveErrorCodes } from "@/lib/microwave-error-codes";
import { microwaveModels } from "@/lib/microwave-catalog";
import { microwaveModelsWithManualPaths } from "@/lib/microwave-library";
import { microwaveManuals } from "@/lib/microwave-content";
import { homeCrumb, microwaveCrumb, microwaveBrandPath, microwaveFaultPath, microwaveGuideCrumb, microwaveErrorPath, microwaveMetadata } from "@/lib/microwave-routes";

type Props = {params: Promise<{id:string}>};
export const dynamicParams = false;
export function generateStaticParams() {
  return microwaveErrorCodes.map(({id})=>({id}));
}

function lookup(id: string) {
  const code = microwaveErrorCodes.find(c=>c.id===id);
  if (!code) notFound();
  return code;
}

export async function generateMetadata({params}: Props) {
  const c = lookup((await params).id);
  return microwaveMetadata(`${c.brand} ${c.code}: ${c.title} (${c.applicability})`,`${c.brand} ${c.code}: ${c.title}. Применимость: ${c.applicability}. Что можно проверить до обращения.`,microwaveErrorPath(c.id));
}

export default async function Page({params}: Props) {
  const c = lookup((await params).id);
  const manuals = microwaveModelsWithManualPaths(microwaveModels.filter(m=>m.brand===c.brand && c.modelIds.includes(m.model)));
  return <MicrowaveDetail title={`${c.brand} ${c.code} — ${c.title}`} description={`Применимость: ${c.applicability}. Сверьте семейство и обозначение с руководством своей модели.`} crumbs={[homeCrumb,microwaveCrumb,microwaveGuideCrumb,{name:`${c.brand} ${c.code}`,path:microwaveErrorPath(c.id)}]}>
    {([
      ["Возможные причины",c.causes],
      ["Что можно сделать без разборки",c.safeActions],
      ["Проверка специалистом",c.professionalChecks],
    ] as const).map(([title,items])=><section key={title}><h2>{title}</h2><ul className="mw-plain">{items.map(text=><li key={text}>{text}</li>)}</ul></section>)}
    <section><h2>Источники и документация</h2><a href={c.sourceUrl} rel="noreferrer">{c.sourceTitle}</a>{c.manufacturerSourceUrl && <a href={c.manufacturerSourceUrl} rel="noreferrer">Первоисточник, указанный в публикации</a>}</section>
    <div className="mw-related">
      <Link href={microwaveBrandPath(c.brand)}>Модели и ошибки {c.brand}</Link>
      {c.relatedSymptomId && <Link href={microwaveFaultPath(c.relatedSymptomId)}>Связанный симптом</Link>}
      {manuals.map(m=>m.manualPath && <Link key={m.model} href={m.manualPath}>Руководство {m.model}</Link>)}
      <Link href={microwaveManuals}>Найти другое руководство</Link>
    </div>
  </MicrowaveDetail>;
}
