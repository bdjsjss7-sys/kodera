import Link from "next/link";
import { notFound } from "next/navigation";
import { RangeHoodDetail } from "@/components/RangeHoodShell";
import { RangeHoodCatalog, RangeHoodErrorSearch } from "@/components/RangeHoodTools";
import { rangeHoodModels } from "@/lib/range-hood-catalog";
import { rangeHoodErrorCodes } from "@/lib/range-hood-error-codes";
import { rangeHoodGuide, rangeHoodManuals, rangeHoodPath } from "@/lib/range-hood-content";
import { homeCrumb, rangeHoodCrumb, rangeHoodBrands, rangeHoodBrandPath, rangeHoodMetadata, rangeHoodSlug } from "@/lib/range-hood-routes";
import { rangeHoodModelsWithManualPaths } from "@/lib/range-hood-library";

type Props = {params: Promise<{brand:string}>};
export const dynamicParams = false;
export function generateStaticParams() {
  return rangeHoodBrands.map(name=>({brand:rangeHoodSlug(name)}));
}

function lookup(slug: string) {
  const name = rangeHoodBrands.find(brand=>rangeHoodSlug(brand)===slug);
  if (!name) notFound();
  return name;
}

export async function generateMetadata({params}: Props) {
  const name = lookup((await params).brand);
  return rangeHoodMetadata(`Ремонт кухонных вытяжек ${name} в Гродно`, `Каталог кухонных вытяжек ${name}, документация и порядок обращения за диагностикой в Гродно.`, rangeHoodBrandPath(name));
}

export default async function Page({params}: Props) {
  const name = lookup((await params).brand);
  const codes = rangeHoodErrorCodes.filter(e=>e.brand===name);
  const models = rangeHoodModelsWithManualPaths(rangeHoodModels.filter(m=>m.brand===name));
  const examples = models.slice(0,3).map(m=>m.model).join(", ");
  const entrySummary = examples ? `В каталоге ${name} есть модели ${examples}.` : `Для ${name} доступны записи справочника с указанием применимости.`;
  const title = `Кухонные вытяжки ${name}: диагностика в Гродно`;
  return <RangeHoodDetail title={title} description={`${entrySummary} Сверьте полный номер с шильдиком. Он нужен для подбора руководства и запчастей. Возможность обслуживания уточняется при обращении.`} crumbs={[homeCrumb,rangeHoodCrumb,{name,path:rangeHoodBrandPath(name)}]}>
    {models.length>0 && <section><h2>Подтверждённые модели {name}</h2><RangeHoodCatalog models={models}/></section>}
    {codes.length>0 && <section><h2>Коды ошибок {name}</h2><RangeHoodErrorSearch items={codes} base={rangeHoodGuide}/></section>}
    <section><h2>Что подготовить к звонку</h2><p>Назовите модель, адрес установки и проявление неисправности. Если дисплей показывает код, сфотографируйте его и запишите, в каком режиме он появился.</p>
      <div className="rh-related"><Link href={`${rangeHoodPath}#diagnostics`}>Диагностика по симптомам</Link><Link href={rangeHoodManuals}>Библиотека инструкций</Link><Link href={`${rangeHoodPath}#contact`}>Связаться с Codera</Link></div>
    </section>
  </RangeHoodDetail>;
}
