import { gasRangeModels } from "@/lib/gas-range-catalog";
import { gasRangeManualRecords, manualPath } from "@/lib/manual-library";
import { GasRangeModelSearch } from "./GasRangeModelSearch";

export function GasRangeCatalog({ brand }: { brand?: string }) {
  const models = gasRangeModels.flatMap((model, index) => !brand || model.brand === brand ? [{
    ...model, href: manualPath(gasRangeManualRecords[index]),
  }] : []);
  return <GasRangeModelSearch models={models} brand={brand} />;
}
