import Link from "next/link";
import { notFound } from "next/navigation";
import { RefrigeratorDetail } from "@/components/RefrigeratorShell";
import { RefrigeratorCatalog, RefrigeratorErrorSearch } from "@/components/RefrigeratorTools";
import { refrigeratorModels } from "@/lib/refrigerator-catalog";
import { refrigeratorErrorCodes } from "@/lib/refrigerator-error-codes";
import { refrigeratorGuide, refrigeratorManuals, refrigeratorPath } from "@/lib/refrigerator-content";
import { homeCrumb, refrigeratorCrumb, refrigeratorBrands, refrigeratorBrandPath, refrigeratorMetadata, refrigeratorSlug } from "@/lib/refrigerator-routes";
import { refrigeratorModelsWithManualPaths } from "@/lib/refrigerator-library";

type Props = {params: Promise<{brand:string}>};
export const dynamicParams = false;
export function generateStaticParams() {
  return refrigeratorBrands.map(name=>({brand:refrigeratorSlug(name)}));
}

function lookup(slug: string) {
  const name = refrigeratorBrands.find(brand=>refrigeratorSlug(brand)===slug);
  if (!name) notFound();
  return name;
}

export async function generateMetadata({params}: Props) {
  const name = lookup((await params).brand);
  return refrigeratorMetadata(`Ремонт холодильников ${name} в Гродно`, `Каталог холодильников ${name}, документация и порядок обращения за диагностикой в Гродно.`, refrigeratorBrandPath(name));
}

export default async function Page({params}: Props) {
  const name = lookup((await params).brand);
  const codes = refrigeratorErrorCodes.filter(e=>e.brand===name);
  const models = refrigeratorModelsWithManualPaths(refrigeratorModels.filter(m=>m.brand===name));
  const title = `Холодильники ${name}: диагностика в Гродно`;
  return <RefrigeratorDetail title={title} description={`Сверьте полный номер ${name} с шильдиком. Он нужен для подбора руководства и запчастей. Возможность обслуживания уточняется при обращении.`} crumbs={[homeCrumb,refrigeratorCrumb,{name,path:refrigeratorBrandPath(name)}]}>
    {models.length>0 && <section><h2>Подтверждённые модели {name}</h2><RefrigeratorCatalog models={models}/></section>}
    {codes.length>0 && <section><h2>Коды ошибок {name}</h2><RefrigeratorErrorSearch items={codes} base={refrigeratorGuide}/></section>}
    <section><h2>Что подготовить к звонку</h2><p>Назовите модель, адрес установки и проявление неисправности. Если дисплей показывает код, сфотографируйте его вместе с температурными показаниями.</p>
      <div className="fr-related"><Link href={`${refrigeratorPath}#diagnostics`}>Диагностика по симптомам</Link><Link href={refrigeratorManuals}>Библиотека инструкций</Link><Link href={`${refrigeratorPath}#contact`}>Связаться с Codera</Link></div>
    </section>
  </RefrigeratorDetail>;
}
