import { rangeHoodModels, type RangeHoodModel } from "@/lib/range-hood-catalog";
import { rangeHoodManuals } from "@/lib/range-hood-content";

export const rangeHoodManualKey = (text: string) => text.toLowerCase().replace(/ё/g,"е")
  .replace(/[^a-zа-я0-9]/g, "")
  .replace(/[а-я]/g, letter=>`_${letter.codePointAt(0)!.toString(16)}_`);

export const rangeHoodManualRecords = rangeHoodModels.flatMap(({brand,model,source,manual}) => {
  if (!manual) return [];
  return [{
    category: "rangeHood", brand, model, source, manualType: manual.type,
    key: `range-hood-${rangeHoodManualKey(brand)}-${rangeHoodManualKey(model)}`,
    ...(manual.language === "ru" ? {exact: manual.url} : {english: manual.url}),
  }];
});

export const rangeHoodLibraryStats = {
  models: rangeHoodModels.length,
  documentedModels: rangeHoodManualRecords.length,
  documents: new Set(rangeHoodModels.flatMap(m=>m.manual ? [m.manual.url] : [])).size,
  english: new Set(rangeHoodModels.flatMap(m=>m.manual?.language === "en" ? [m.manual.url] : [])).size,
  russian: new Set(rangeHoodModels.flatMap(m=>m.manual?.language === "ru" ? [m.manual.url] : [])).size,
};

export type RangeHoodCatalogRow = Pick<RangeHoodModel,"brand"|"model"|"designation"|"kind"|"region"|"market"|"source"|"sourceArchiveId"|"installation"|"controls"|"ventilation"|"widthCm"> & {
  manualPath?: string;
  manualLanguage?: "ru" | "en";
};

const paths = new Map(rangeHoodManualRecords.map(m=>[JSON.stringify([m.brand,m.model]),`${rangeHoodManuals}${m.key}/`]));

export function rangeHoodModelsWithManualPaths(models: typeof rangeHoodModels): RangeHoodCatalogRow[] {
  return models.map(({brand,model,designation,kind,region,market,source,sourceArchive,sourceArchiveId,installation,controls,ventilation,widthCm,manual})=>({
    brand,model,designation,kind,region,market,source:manual ? source : sourceArchive || source,sourceArchiveId:manual ? undefined : sourceArchiveId,installation,controls,ventilation,widthCm,
    manualPath:paths.get(JSON.stringify([brand,model])),manualLanguage:manual?.language,
  }));
}
