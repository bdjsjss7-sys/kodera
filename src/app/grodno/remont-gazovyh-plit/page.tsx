import { GasRangePage } from "@/components/GasRangePage";
import { gasRangePath } from "@/lib/gas-range";
import { gasRangeMetadata } from "@/lib/gas-range-seo";

export const metadata = gasRangeMetadata(
  "Ремонт газовых и комбинированных плит в Гродно",
  "Как определить тип плиты и причину обращения в Гродно. Справочник симптомов, поиск модели и инструкции, условия обслуживания электрической духовки.",
  gasRangePath,
);

export default function Page() {
  return <GasRangePage />;
}
