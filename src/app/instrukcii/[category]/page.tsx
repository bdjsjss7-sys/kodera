import {absoluteUrl,socialMetadata,serializeJsonLd} from "@/lib/seo";
import {getManualCounts} from "@/lib/manual-library";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { manualCategories, manualCategoryPath, manualPath, manuals } from "@/lib/manual-library";
import { ManualDirectory } from "@/components/ManualDirectory";
import { RangeHoodLibraryStats } from "@/components/RangeHoodLibraryStats";
import { RangeHoodSchema } from "@/components/RangeHoodShell";
import { homeCrumb, rangeHoodMetadata } from "@/lib/range-hood-routes";

import { RefrigeratorLibraryStats } from "@/components/RefrigeratorLibraryStats";
import { MicrowaveLibraryStats } from "@/components/MicrowaveLibraryStats";
import { RefrigeratorSchema } from "@/components/RefrigeratorShell";
import { MicrowaveSchema } from "@/components/MicrowaveShell";
import { refrigeratorMetadata } from "@/lib/refrigerator-routes";
import { microwaveMetadata } from "@/lib/microwave-routes";

import { ReferenceLinks } from "@/components/ReferenceLinks";

type Props = { params: Promise<{category: string}> };
export const dynamicParams = false;
export function generateStaticParams() {
  return manualCategories.map(category=>({category: category[1]}));
}

export async function generateMetadata({params}: Props): Promise<Metadata> {
  const {category} = await params;
  const entry = manualCategories.find(item=>item[1]===category);
  if (!entry) return {};
  const title = entry[2] + ": инструкции и поиск документации";
  const description = "Поиск руководств по производителям, моделям и доступным языкам. " + entry[6];
  const path = manualCategoryPath(entry[0]);
  if (entry[0]==="rangeHood") return rangeHoodMetadata(title,description,path);
  if (entry[0]==="refrigerator") return refrigeratorMetadata(title,description,path);
  if (entry[0]==="microwave") return microwaveMetadata(title,description,path);
  return {title,description,...socialMetadata(path,title+" | Codera",description,entry[4]),robots:{index:false,follow:true}};
}

export default async function Page({params}: Props) {
  const {category} = await params;
  const entry = manualCategories.find(item=>item[1]===category);
  if (!entry) notFound();
  const isRangeHood = entry[0]==="rangeHood";
  const isRefrigerator = entry[0]==="refrigerator";
  const isMicrowave = entry[0]==="microwave";
  const crumbs = [homeCrumb,{name:"Инструкции",path:"/instrukcii/"},{name:entry[2],path:manualCategoryPath(entry[0])}];
  const byBrand = new Map<string, { href: string; label: string }[]>();
  const records = manuals.filter(record => record.category === entry[0])
    .sort((a, b) => a.brand.localeCompare(b.brand, "ru") || a.model.localeCompare(b.model, "ru", { numeric: true }));
  for (const record of records) {
    const links = byBrand.get(record.brand) ?? [];
    links.push({ href: manualPath(record), label: record.model });
    byBrand.set(record.brand, links);
  }
  return <main className="manual-page">
    {!isRangeHood&&!isRefrigerator&&!isMicrowave&&<script type="application/ld+json" dangerouslySetInnerHTML={{__html:serializeJsonLd({"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:crumbs.map((crumb,i)=>({"@type":"ListItem",position:i+1,name:crumb.name,item:absoluteUrl(crumb.path)}))})}}/>}
    {isRangeHood && <RangeHoodSchema crumbs={crumbs}/>}
    {isRefrigerator && <RefrigeratorSchema crumbs={crumbs}/>}
    {isMicrowave && <MicrowaveSchema crumbs={crumbs}/>}
    <header className="manual-head"><div className="manual-wrap"><Link href="/">Codera</Link><Link href="/instrukcii/">Вся библиотека</Link></div></header>
    <section className="manual-hero"><div className="manual-wrap">
      <Link href="/instrukcii/">Инструкции /</Link><h1>{entry[2]}: инструкции и документация</h1>
      <p>{entry[6]}</p><Link href={`/grodno/${entry[3]}/`}>Ремонт в Гродно →</Link>
      {entry[5] && <p><Link href={entry[5]}>Справочник кодов ошибок →</Link></p>}
    </div></section>
    <div className="manual-wrap manual-body">
      {isRangeHood && <RangeHoodLibraryStats/>}
      {isRefrigerator && <RefrigeratorLibraryStats/>}
      {isMicrowave && <MicrowaveLibraryStats/>}
      <p>{getManualCounts(records).models} карточек моделей · {getManualCounts(records).documentedModels} со ссылками на документы · {getManualCounts(records).russianLookupModels} с записью русского руководства в официальном каталоге.</p>{(isRangeHood||isRefrigerator||isMicrowave)&&<p><Link href={`/grodno/${entry[3]}/#models`}>Открыть полный каталог обозначений моделей →</Link></p>}<ManualDirectory category={entry[0]}/>
      <ReferenceLinks title="Все модели по производителям" groups={byBrand}>
        <p>Откройте карточку модели, чтобы увидеть доступные руководства и страницы поддержки.</p>
      </ReferenceLinks>
    </div>
  </main>;
}
