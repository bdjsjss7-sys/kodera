import Link from "next/link";
import { notFound } from "next/navigation";
import { MicrowaveDetail } from "@/components/MicrowaveShell";
import { MicrowaveCatalog, MicrowaveErrorSearch } from "@/components/MicrowaveTools";
import { microwaveModels } from "@/lib/microwave-catalog";
import { microwaveErrorCodes } from "@/lib/microwave-error-codes";
import { microwaveGuide, microwaveManuals, microwavePath } from "@/lib/microwave-content";
import { homeCrumb, microwaveCrumb, microwaveBrands, microwaveBrandPath, microwaveMetadata, microwaveSlug } from "@/lib/microwave-routes";
import { microwaveModelsWithManualPaths } from "@/lib/microwave-library";

type Props = {params: Promise<{brand:string}>};
export const dynamicParams = false;
export function generateStaticParams() {
  return microwaveBrands.map(name=>({brand:microwaveSlug(name)}));
}

function lookup(slug: string) {
  const name = microwaveBrands.find(brand=>microwaveSlug(brand)===slug);
  if (!name) notFound();
  return name;
}

export async function generateMetadata({params}: Props) {
  const name = lookup((await params).brand);
  return microwaveMetadata(`Ремонт микроволновых печей ${name} в Гродно`, `Каталог микроволновых печей ${name}, документация и порядок обращения за диагностикой в Гродно.`, microwaveBrandPath(name));
}

export default async function Page({params}: Props) {
  const name = lookup((await params).brand);
  const codes = microwaveErrorCodes.filter(e=>e.brand===name);
  const models = microwaveModelsWithManualPaths(microwaveModels.filter(m=>m.brand===name));
  const examples = models.slice(0,3).map(m=>m.model).join(", ");
  const entrySummary = examples ? `В каталоге ${name} есть модели ${examples}.` : `Для ${name} доступны записи справочника с указанием применимости.`;
  const title = `Микроволновые печи ${name}: диагностика в Гродно`;
  return <MicrowaveDetail title={title} description={`${entrySummary} Сверьте полный номер с шильдиком. Он нужен для подбора руководства и запчастей. Возможность обслуживания уточняется при обращении.`} crumbs={[homeCrumb,microwaveCrumb,{name,path:microwaveBrandPath(name)}]}>
    {models.length>0 && <section><h2>Подтверждённые модели {name}</h2><MicrowaveCatalog models={models}/></section>}
    {codes.length>0 && <section><h2>Коды ошибок {name}</h2><MicrowaveErrorSearch items={codes} base={microwaveGuide}/></section>}
    <section><h2>Что подготовить к звонку</h2><p>Назовите модель, адрес установки и проявление неисправности. Если дисплей показывает код, сфотографируйте его и запишите, в каком режиме он появился.</p>
      <div className="mw-related"><Link href={`${microwavePath}#diagnostics`}>Диагностика по симптомам</Link><Link href={microwaveManuals}>Библиотека инструкций</Link><Link href={`${microwavePath}#contact`}>Связаться с Codera</Link></div>
    </section>
  </MicrowaveDetail>;
}
