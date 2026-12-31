import { manuals, manualPath } from "@/lib/manual-library";
import { packDirectoryRow } from "@/lib/manual-directory-payload";
import { ManualDirectoryClient } from "./ManualDirectoryClient";

export function ManualDirectory({ category, compact, cooking }: {
  category?: string;
  compact?: boolean;
  cooking?: boolean;
}) {
  const pool = manuals.filter(record => cooking
    ? record.category === "range" || record.category === "induction"
    : !category || record.category === category
  ).sort((a,b)=>a.brand.localeCompare(b.brand,"ru")||a.model.localeCompare(b.model,"ru",{numeric:true})||a.key.localeCompare(b.key)).map(record => ({
    category: record.category,
    brand: record.brand,
    model: record.model,
    href: manualPath(record),
    exact: Boolean(record.exact),
    russianLookup: Boolean(record.russianLookup),
    english: Boolean(record.english),
    catalog: Boolean(record.catalog),
    source: Boolean(record.source),
  })).map(packDirectoryRow);
  return <ManualDirectoryClient rowsPacked={pool} category={category} compact={compact} cooking={cooking} />;
}
