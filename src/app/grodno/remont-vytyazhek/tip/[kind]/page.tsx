import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { RangeHoodDetail } from "@/components/RangeHoodShell";
import { RangeHoodCatalog } from "@/components/RangeHoodTools";
import { rangeHoodModels } from "@/lib/range-hood-catalog";
import { rangeHoodModelsWithManualPaths } from "@/lib/range-hood-library";
import { rangeHoodPath, rangeHoodTypes } from "@/lib/range-hood-content";
import { homeCrumb, rangeHoodCrumb, rangeHoodMetadata, rangeHoodTypePath } from "@/lib/range-hood-routes";

type Props = {params: Promise<{kind:string}>};
export const dynamicParams = false;
export function generateStaticParams() {
  return rangeHoodTypes.map(({id})=>({kind:id}));
}

function lookup(id: string) {
  const type = rangeHoodTypes.find(t=>t.id===id);
  if (!type) notFound();
  return type;
}

export async function generateMetadata({params}: Props) {
  const type = lookup((await params).kind);
  return rangeHoodMetadata(`${type.title}: диагностика и ремонт в Гродно`,type.description,rangeHoodTypePath(type.id));
}

export default async function Page({params}: Props) {
  const type = lookup((await params).kind);
  const models = rangeHoodModelsWithManualPaths(rangeHoodModels.filter(m=>type.matches(m)));
  return <RangeHoodDetail title={type.title} description={type.description} crumbs={[homeCrumb,rangeHoodCrumb,{name:type.title,path:rangeHoodTypePath(type.id)}]}>
    <section className="rh-media">
      <div>
        <h2>Что сообщить мастеру</h2>
        <p>{type.details}</p>
        <p><Link href={`${rangeHoodPath}#diagnostics`}>Найти симптом</Link></p>
        <p><Link href={`${rangeHoodPath}#types`}>Сравнить с другими типами →</Link></p>
      </div>
      <Image unoptimized src={`/service-types/range-hoods/${type.id}.webp`} alt={`Редакционная иллюстрация: ${type.title.toLowerCase()}`} width={400} height={400} />
    </section>
    {models.length>0 && <section><h2>Модели этого типа</h2><RangeHoodCatalog models={models}/></section>}
    <p><Link href={`${rangeHoodPath}#prices`}>Перейти к оценке стоимости</Link></p>
  </RangeHoodDetail>;
}
