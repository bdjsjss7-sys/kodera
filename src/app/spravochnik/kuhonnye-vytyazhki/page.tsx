import { ReferenceLinks } from "@/components/ReferenceLinks";
import { rangeHoodSymptoms } from "@/lib/range-hood-diagnostics";
import Link from "next/link";
import { RangeHoodDetail } from "@/components/RangeHoodShell";
import { RangeHoodErrorSearch } from "@/components/RangeHoodTools";
import { rangeHoodErrorCodes, rangeHoodErrorCodeReference } from "@/lib/range-hood-error-codes";
import { rangeHoodGuide, rangeHoodManuals, rangeHoodPath } from "@/lib/range-hood-content";
import { homeCrumb, rangeHoodCrumb, rangeHoodFaultPath, rangeHoodGuideCrumb, rangeHoodMetadata } from "@/lib/range-hood-routes";

const title = "Коды ошибок и индикаторы кухонных вытяжек";
const description = "Поиск по производителю, модели и типу сигнала. Ошибки, напоминания об уходе и штатные режимы с документированной применимостью.";
export const metadata = rangeHoodMetadata(title,description,rangeHoodGuide);

export default function Page() {
  const symptoms = new Map<string, { href: string; label: string }[]>();
  for (const { id, title, category } of rangeHoodSymptoms) {
    const links = symptoms.get(category) ?? [];
    links.push({ href: rangeHoodFaultPath(id), label: title });
    symptoms.set(category, links);
  }
  return <RangeHoodDetail title={title} description={description} crumbs={[homeCrumb,rangeHoodCrumb,rangeHoodGuideCrumb]}>
    <RangeHoodErrorSearch items={rangeHoodErrorCodes} base={rangeHoodGuide}/>
    <p>{rangeHoodErrorCodeReference.scope} {rangeHoodErrorCodeReference.verification}</p>
    <p>Если нужной серии нет, запишите код и подберите <Link href={rangeHoodManuals}>руководство по полному обозначению модели</Link>.</p>
    <ReferenceLinks title="Диагностика вытяжек по симптомам" groups={symptoms} />
    <Link href={`${rangeHoodPath}#diagnostics`}>Диагностика по симптомам</Link>
  </RangeHoodDetail>;
}
