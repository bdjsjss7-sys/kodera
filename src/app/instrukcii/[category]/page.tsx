import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { manualCategories, manualCategoryPath } from "@/lib/manual-library";
import { ManualDirectory } from "@/components/ManualDirectory";
import { RefrigeratorLibraryStats } from "@/components/RefrigeratorLibraryStats";
import { RefrigeratorSchema } from "@/components/RefrigeratorShell";
import { homeCrumb, refrigeratorMetadata } from "@/lib/refrigerator-routes";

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
  if (entry[0]==="refrigerator") return refrigeratorMetadata(title,description,path);
  return {title,description,alternates:{canonical:path},robots:{index:false,follow:true}};
}

export default async function Page({params}: Props) {
  const {category} = await params;
  const entry = manualCategories.find(item=>item[1]===category);
  if (!entry) notFound();
  const isRefrigerator = entry[0]==="refrigerator";
  return <main className="manual-page">
    {isRefrigerator && <RefrigeratorSchema crumbs={[homeCrumb,{name:"Инструкции",path:"/instrukcii/"},{name:entry[2],path:manualCategoryPath(entry[0])}]}/>}
    <header className="manual-head"><div className="manual-wrap"><Link href="/">Codera</Link><Link href="/instrukcii/">Вся библиотека</Link></div></header>
    <section className="manual-hero"><div className="manual-wrap">
      <Link href="/instrukcii/">Инструкции /</Link><h1>{entry[2]}: инструкции и документация</h1>
      <p>{entry[6]}</p><Link href={`/grodno/${entry[3]}/`}>Ремонт в Гродно →</Link>
      {isRefrigerator && <p><Link href={entry[5]}>Коды ошибок холодильников →</Link></p>}
    </div></section>
    <div className="manual-wrap manual-body">
      {isRefrigerator && <RefrigeratorLibraryStats/>}
      <ManualDirectory category={entry[0]}/>
    </div>
  </main>;
}
