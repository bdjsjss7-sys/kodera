import { refrigeratorModels, type RefrigeratorModel } from "@/lib/refrigerator-catalog";
import { refrigeratorManuals } from "@/lib/refrigerator-content";

export const refrigeratorManualKey = (text: string) => text.toLowerCase().replace(/ё/g,"е")
  .replace(/[^a-zа-я0-9]/g, "")
  .replace(/[а-я]/g, letter=>`_${letter.codePointAt(0)!.toString(16)}_`);

export const refrigeratorManualRecords = refrigeratorModels.flatMap(({brand,model,source,manual}) => {
  if (!manual) return [];
  return [{
    category: "refrigerator", brand, model, source,
    key: `refrigerator-${refrigeratorManualKey(brand)}-${refrigeratorManualKey(model)}`,
    ...(manual.language === "ru" ? {exact: manual.url} : {english: manual.url}),
  }];
});

export const refrigeratorLibraryStats = {
  models: refrigeratorModels.length,
  documentedModels: refrigeratorManualRecords.length,
  documents: new Set(refrigeratorModels.flatMap(m=>m.manual ? [m.manual.url] : [])).size,
  russian: new Set(refrigeratorModels.flatMap(m=>m.manual?.language === "ru" ? [m.manual.url] : [])).size,
};

export type RefrigeratorCatalogRow = Pick<RefrigeratorModel,"brand"|"model"|"kind"|"region"|"market"|"source"|"sourceArchiveId"> & {
  manualPath?: string;
  manualLanguage?: "ru" | "en";
};

const paths = new Map(refrigeratorManualRecords.map(m=>[JSON.stringify([m.brand,m.model]),`${refrigeratorManuals}${m.key}/`]));

export function refrigeratorModelsWithManualPaths(models: typeof refrigeratorModels): RefrigeratorCatalogRow[] {
  return models.map(({brand,model,kind,region,market,source,sourceArchive,sourceArchiveId,manual})=>({
    brand,model,kind,region,market,source:sourceArchive || source,sourceArchiveId,
    manualPath:paths.get(JSON.stringify([brand,model])),manualLanguage:manual?.language,
  }));
}
