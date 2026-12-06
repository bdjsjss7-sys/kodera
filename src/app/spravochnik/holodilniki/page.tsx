import Link from "next/link";
import { RefrigeratorDetail } from "@/components/RefrigeratorShell";
import { RefrigeratorErrorSearch } from "@/components/RefrigeratorTools";
import { refrigeratorErrorCodes, refrigeratorErrorCodeReference } from "@/lib/refrigerator-error-codes";
import { refrigeratorGuide, refrigeratorManuals, refrigeratorPath } from "@/lib/refrigerator-content";
import { homeCrumb, refrigeratorCrumb, refrigeratorGuideCrumb, refrigeratorMetadata } from "@/lib/refrigerator-routes";

const title = "Коды ошибок холодильников и морозильников";
const description = "Поиск кодов холодильников и морозильников по производителю и серии. Значения ошибок, безопасные действия и ссылки на инструкции.";
export const metadata = refrigeratorMetadata(title,description,refrigeratorGuide);

export default function Page() {
  return <RefrigeratorDetail title={title} description={description} crumbs={[homeCrumb,refrigeratorCrumb,refrigeratorGuideCrumb]}>
    <RefrigeratorErrorSearch items={refrigeratorErrorCodes} base={refrigeratorGuide}/>
    <p>{refrigeratorErrorCodeReference.scope} {refrigeratorErrorCodeReference.verification} <a href={refrigeratorErrorCodeReference.projectUrl}>{refrigeratorErrorCodeReference.title}</a> · <a href={refrigeratorErrorCodeReference.sourceUrl}>закреплённая версия данных</a>.</p>
    <p>Если нужной серии нет, запишите код и подберите <Link href={refrigeratorManuals}>руководство по полному обозначению модели</Link>.</p>
    <Link href={`${refrigeratorPath}#diagnostics`}>Диагностика по симптомам</Link>
  </RefrigeratorDetail>;
}
