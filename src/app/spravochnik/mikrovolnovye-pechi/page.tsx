import Link from "next/link";
import { MicrowaveDetail } from "@/components/MicrowaveShell";
import { MicrowaveErrorSearch } from "@/components/MicrowaveTools";
import { microwaveErrorCodes, microwaveErrorCodeReference } from "@/lib/microwave-error-codes";
import { microwaveGuide, microwaveManuals, microwavePath } from "@/lib/microwave-content";
import { homeCrumb, microwaveCrumb, microwaveGuideCrumb, microwaveMetadata } from "@/lib/microwave-routes";

const title = "Коды ошибок микроволновых печей";
const description = "Расшифровки кодов микроволновых печей с привязкой к модели. Безопасные действия снаружи прибора и ссылки на источники.";
export const metadata = microwaveMetadata(title,description,microwaveGuide);

export default function Page() {
  return <MicrowaveDetail title={title} description={description} crumbs={[homeCrumb,microwaveCrumb,microwaveGuideCrumb]}>
    <MicrowaveErrorSearch items={microwaveErrorCodes} base={microwaveGuide}/>
    <p>{microwaveErrorCodeReference.scope} {microwaveErrorCodeReference.verification} <a href={microwaveErrorCodeReference.projectUrl}>{microwaveErrorCodeReference.title}</a>.</p>
    <p>Если нужной серии нет, запишите код и подберите <Link href={microwaveManuals}>руководство по полному обозначению модели</Link>.</p>
    <Link href={`${microwavePath}#diagnostics`}>Диагностика по симптомам</Link>
  </MicrowaveDetail>;
}
