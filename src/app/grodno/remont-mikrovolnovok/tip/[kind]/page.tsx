import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MicrowaveDetail } from "@/components/MicrowaveShell";
import { MicrowaveCatalog } from "@/components/MicrowaveTools";
import { microwaveModels } from "@/lib/microwave-catalog";
import { microwaveModelsWithManualPaths } from "@/lib/microwave-library";
import { microwavePath, microwaveTypes } from "@/lib/microwave-content";
import { homeCrumb, microwaveCrumb, microwaveMetadata, microwaveTypePath } from "@/lib/microwave-routes";

type Props = {params: Promise<{kind:string}>};
export const dynamicParams = false;
export function generateStaticParams() {
  return microwaveTypes.map(({id})=>({kind:id}));
}

function lookup(id: string) {
  const type = microwaveTypes.find(t=>t.id===id);
  if (!type) notFound();
  return type;
}

export async function generateMetadata({params}: Props) {
  const type = lookup((await params).kind);
  return microwaveMetadata(`${type.title}: диагностика и ремонт в Гродно`,type.description,microwaveTypePath(type.id));
}

export default async function Page({params}: Props) {
  const type = lookup((await params).kind);
  const models = microwaveModelsWithManualPaths(microwaveModels.filter(m=>type.matches(m)));
  return <MicrowaveDetail title={type.title} description={type.description} crumbs={[homeCrumb,microwaveCrumb,{name:type.title,path:microwaveTypePath(type.id)}]}>
    <section className="mw-media">
      <div>
        <h2>Что сообщить мастеру</h2>
        <p>{type.details}</p>
        <p><Link href={`${microwavePath}#diagnostics`}>Найти симптом</Link></p>
        <p><Link href={`${microwavePath}#types`}>Сравнить с другими типами →</Link></p>
      </div>
      <Image unoptimized src={`/service-types/microwaves/${type.id}.webp`} alt={`Редакционная иллюстрация: ${type.title.toLowerCase()}`} width={400} height={400} />
    </section>
    {models.length>0 && <section><h2>Модели этого типа</h2><MicrowaveCatalog models={models}/></section>}
    <p><Link href={`${microwavePath}#prices`}>Перейти к оценке стоимости</Link></p>
  </MicrowaveDetail>;
}
