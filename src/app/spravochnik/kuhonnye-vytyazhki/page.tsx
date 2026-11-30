import Link from "next/link";
import { RangeHoodDetail } from "@/components/RangeHoodShell";
import { RangeHoodErrorSearch } from "@/components/RangeHoodTools";
import { rangeHoodErrorCodes, rangeHoodErrorCodeReference } from "@/lib/range-hood-error-codes";
import { rangeHoodGuide, rangeHoodManuals, rangeHoodPath } from "@/lib/range-hood-content";
import { homeCrumb, rangeHoodCrumb, rangeHoodGuideCrumb, rangeHoodMetadata } from "@/lib/range-hood-routes";

const title = "Коды ошибок и индикаторы кухонных вытяжек";
const description = "Поиск по производителю, модели и типу сигнала. Ошибки, напоминания об уходе и штатные режимы с документированной применимостью.";
export const metadata = rangeHoodMetadata(title,description,rangeHoodGuide);

export default function Page() {
  return <RangeHoodDetail title={title} description={description} crumbs={[homeCrumb,rangeHoodCrumb,rangeHoodGuideCrumb]}>
    <RangeHoodErrorSearch items={rangeHoodErrorCodes} base={rangeHoodGuide}/>
    <p>{rangeHoodErrorCodeReference.scope} {rangeHoodErrorCodeReference.verification}</p>
    <p>Если нужной серии нет, запишите код и подберите <Link href={rangeHoodManuals}>руководство по полному обозначению модели</Link>.</p>
    <Link href={`${rangeHoodPath}#diagnostics`}>Диагностика по симптомам</Link>
  </RangeHoodDetail>;
}
