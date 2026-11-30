import { notFound } from "next/navigation";
import { GasRangePage } from "@/components/GasRangePage";
import { gasBrands, gasBrandPath } from "@/lib/gas-range";
import { gasRangeMetadata } from "@/lib/gas-range-seo";

type Props = { params: Promise<{ brand: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return gasBrands.map(brand => ({ brand: brand.toLowerCase() }));
}

async function resolveBrand(params: Props["params"]) {
  const { brand } = await params;
  return gasBrands.find(name => name.toLowerCase() === brand);
}

export async function generateMetadata({ params }: Props) {
  const brand = await resolveBrand(params);
  return brand ? gasRangeMetadata(
    `Газовые и комбинированные плиты ${brand} в Гродно`,
    `Как определить модель плиты ${brand}, найти документацию и описать неисправность. Безопасные действия и условия обслуживания в Гродно.`,
    gasBrandPath(brand),
  ) : {};
}

export default async function Page({ params }: Props) {
  const brand = await resolveBrand(params);
  if (!brand) notFound();
  return <GasRangePage brand={brand} />;
}
