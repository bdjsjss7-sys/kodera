import { microwaveModels, type MicrowaveModel } from "@/lib/microwave-catalog";
import { microwaveManuals } from "@/lib/microwave-content";

export const microwaveManualKey = (text: string) => text.toLowerCase().replace(/ё/g,"е")
  .replace(/[^a-zа-я0-9]/g, "")
  .replace(/[а-я]/g, letter=>`_${letter.codePointAt(0)!.toString(16)}_`);

export const microwaveManualRecords = microwaveModels.flatMap(({brand,model,source,manual}) => {
  if (!manual) return [];
  return [{
    category: "microwave", brand, model, source,
    key: `microwave-${microwaveManualKey(brand)}-${microwaveManualKey(model)}`,
    ...(manual.language === "ru" ? {exact: manual.url} : {english: manual.url}),
  }];
});

export const microwaveLibraryStats = {
  models: microwaveModels.length,
  documentedModels: microwaveManualRecords.length,
  documents: new Set(microwaveModels.flatMap(m=>m.manual ? [m.manual.url] : [])).size,
  english: new Set(microwaveModels.flatMap(m=>m.manual?.language === "en" ? [m.manual.url] : [])).size,
  russian: new Set(microwaveModels.flatMap(m=>m.manual?.language === "ru" ? [m.manual.url] : [])).size,
};

export type MicrowaveCatalogRow = Pick<MicrowaveModel,"brand"|"model"|"kind"|"region"|"market"|"source"|"sourceArchiveId"|"installation"|"controls"|"inverter"> & {
  manualPath?: string;
  manualLanguage?: "ru" | "en";
};

const paths = new Map(microwaveManualRecords.map(m=>[JSON.stringify([m.brand,m.model]),`${microwaveManuals}${m.key}/`]));

export function microwaveModelsWithManualPaths(models: typeof microwaveModels): MicrowaveCatalogRow[] {
  return models.map(({brand,model,kind,region,market,source,sourceArchive,sourceArchiveId,installation,controls,inverter,manual})=>({
    brand,model,kind,region,market,source:manual ? source : sourceArchive || source,sourceArchiveId:manual ? undefined : sourceArchiveId,installation,controls,inverter,
    manualPath:paths.get(JSON.stringify([brand,model])),manualLanguage:manual?.language,
  }));
}
