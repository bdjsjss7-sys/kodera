import { GasRangePage } from "@/components/GasRangePage";
import { gasRangePath } from "@/lib/gas-range";
import { gasRangeMetadata } from "@/lib/gas-range-seo";

export const metadata = gasRangeMetadata(
  "Ремонт газовых и комбинированных плит в Гродно",
  "Диагностика по симптомам, модели и инструкции газовых и комбинированных плит. Условия обслуживания электрической части и порядок обращения при запахе газа.",
  gasRangePath,
);

export default function Page() {
  return <GasRangePage />;
}
