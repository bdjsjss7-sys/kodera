import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { RefrigeratorDetail } from "@/components/RefrigeratorShell";
import { RefrigeratorCatalog } from "@/components/RefrigeratorTools";
import { refrigeratorModels } from "@/lib/refrigerator-catalog";
import { refrigeratorModelsWithManualPaths } from "@/lib/refrigerator-library";
import { refrigeratorPath, refrigeratorTypes } from "@/lib/refrigerator-content";
import { homeCrumb, refrigeratorCrumb, refrigeratorMetadata, refrigeratorTypePath } from "@/lib/refrigerator-routes";

type Props = {params: Promise<{kind:string}>};
export const dynamicParams = false;
export function generateStaticParams() {
  return refrigeratorTypes.map(({id})=>({kind:id}));
}

function lookup(id: string) {
  const type = refrigeratorTypes.find(t=>t.id===id);
  if (!type) notFound();
  return type;
}

export async function generateMetadata({params}: Props) {
  const type = lookup((await params).kind);
  return refrigeratorMetadata(`${type.title}: диагностика и ремонт в Гродно`,type.description,refrigeratorTypePath(type.id));
}

export default async function Page({params}: Props) {
  const type = lookup((await params).kind);
  const models = refrigeratorModelsWithManualPaths(refrigeratorModels.filter(m=>m.kind===type.kind));
  return <RefrigeratorDetail title={type.title} description={type.description} crumbs={[homeCrumb,refrigeratorCrumb,{name:type.title,path:refrigeratorTypePath(type.id)}]}>
    <section className="fr-media">
      <div>
        <h2>Что сообщить мастеру</h2>
        <p>{type.details}</p>
        <p><Link href={`${refrigeratorPath}#diagnostics`}>Найти симптом</Link></p>
        <p><Link href={`${refrigeratorPath}#types`}>Сравнить с другими типами →</Link></p>
      </div>
      <Image unoptimized src={`/service-types/refrigerators/${type.id}.webp`} alt={`Редакционная иллюстрация: ${type.title.toLowerCase()}`} width={400} height={400} />
    </section>
    {models.length>0 && <section><h2>Модели этого типа</h2><RefrigeratorCatalog models={models}/></section>}
    <p><Link href={`${refrigeratorPath}#prices`}>Перейти к оценке стоимости</Link></p>
  </RefrigeratorDetail>;
}
