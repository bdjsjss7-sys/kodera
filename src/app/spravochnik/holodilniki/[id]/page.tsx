import Link from "next/link";
import { notFound } from "next/navigation";
import { RefrigeratorDetail } from "@/components/RefrigeratorShell";
import { refrigeratorErrorCodes } from "@/lib/refrigerator-error-codes";
import { refrigeratorManuals } from "@/lib/refrigerator-content";
import { homeCrumb, refrigeratorCrumb, refrigeratorBrandPath, refrigeratorFaultPath, refrigeratorGuideCrumb, refrigeratorErrorPath, refrigeratorMetadata } from "@/lib/refrigerator-routes";

type Props = {params: Promise<{id:string}>};
export const dynamicParams = false;
export function generateStaticParams() {
  return refrigeratorErrorCodes.map(({id})=>({id}));
}

function lookup(id: string) {
  const code = refrigeratorErrorCodes.find(c=>c.id===id);
  if (!code) notFound();
  return code;
}

export async function generateMetadata({params}: Props) {
  const c = lookup((await params).id);
  return refrigeratorMetadata(`${c.brand} ${c.code}: ${c.title} (${c.applicability})`,`${c.brand} ${c.code}: ${c.title}. Применимость: ${c.applicability}. Что можно проверить до обращения.`,refrigeratorErrorPath(c.id));
}

export default async function Page({params}: Props) {
  const c = lookup((await params).id);
  return <RefrigeratorDetail title={`${c.brand} ${c.code} — ${c.title}`} description={`Применимость: ${c.applicability}. Сверьте семейство и обозначение с руководством своей модели.`} crumbs={[homeCrumb,refrigeratorCrumb,refrigeratorGuideCrumb,{name:`${c.brand} ${c.code}`,path:refrigeratorErrorPath(c.id)}]}>
    {([
      ["Возможные причины",c.causes],
      ["Что можно сделать без разборки",c.safeActions],
      ["Проверка специалистом",c.professionalChecks],
    ] as const).map(([title,items])=><section key={title}><h2>{title}</h2><ul className="fr-plain">{items.map(text=><li key={text}>{text}</li>)}</ul></section>)}
    <section><h2>Источники и документация</h2><a href={c.sourceUrl} rel="noreferrer">{c.sourceTitle}</a><a href={c.manufacturerSourceUrl} rel="noreferrer">Первоисточник, указанный в публикации</a></section>
    <div className="fr-related">
      <Link href={refrigeratorBrandPath(c.brand)}>Модели и ошибки {c.brand}</Link>
      {c.relatedSymptomId && <Link href={refrigeratorFaultPath(c.relatedSymptomId)}>Связанный симптом</Link>}
      <Link href={refrigeratorManuals}>Найти руководство</Link>
    </div>
  </RefrigeratorDetail>;
}
