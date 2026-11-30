import { serbiaRangeHoodArchive, serbiaRangeHoodRows } from "../data/range-hoods/serbia";
import { elbaRows, elicaRows } from "../data/range-hoods/manufacturers";

export type RangeHoodKind = "telescopic" | "inclined" | "dome" | "chimney" | "canopy" | "downdraft";
export type RangeHoodInstallation = "built-in" | "wall" | "under-cabinet" | "island" | "ceiling" | "corner" | "countertop" | "suspended";
export type RangeHoodControls = "mechanical" | "electronic" | "touch";
export type RangeHoodVentilation = "ducted" | "recirculation" | "both";

export type RangeHoodModel = {
  brand: string;
  model: string;
  designation?: string;
  source: string;
  sourceType: "retailer-archive" | "manufacturer-catalogue" | "manufacturer-manual";
  kind?: RangeHoodKind;
  installation?: RangeHoodInstallation;
  widthCm?: number;
  controls?: RangeHoodControls;
  ventilation?: RangeHoodVentilation;
  market?: string;
  region?: string;
  sourceArchive?: string;
  sourceArchiveId?: number;
  manual?: { url: string; language: "ru" | "en"; type: "operation" | "installation" | "operation-installation" };
};

const electroluxManual = "https://raw.githubusercontent.com/a-favier/kitchen/245d9199a95d3cb3f8c082fd8653a8348b38f114/files/Electrolux%20LFG716X2%20-%20hotte%20-%20Notice.pdf";
const catalogueBase = "https://raw.githubusercontent.com/regonlykc-debug/ShowRoom/6ac09f3c8a2d4cb08fc40765dd2fff0d0f953da7/pdfs";
const elicaCatalogue = `${catalogueBase}/elica/Elica_Catalogo_ITA_21X28_web_Senza%20prezzi.pdf`;
const elbaCatalogue = `${catalogueBase}/elba/ELBA%20EXPORT%202025%20built%20in%20cooking%20range_V1.pdf`;
const bekoCatalogue = `${catalogueBase}/beko/beko-built-in-2025.pdf`;

const bekoRows = [
  [35, "BHCB96741BBHS", null, "wall", 89.8, "touch"],
  [36, "BHCB66741BBHS", null, "wall", 59.8, "touch"],
  [36, "CWB6441XN", "chimney", "wall", 59.8, null],
  [36, "BHCA66741BBHS", "inclined", "wall", 59.5, "touch"],
  [36, "CWB 9441 XN", "chimney", "wall", 90, null],
  [37, "CTB 9250 XH", "telescopic", "under-cabinet", 89.8, null],
  [37, "CTB 6250 XH", "telescopic", "under-cabinet", 59.8, null],
  [37, "CFB 9433 XH", null, "under-cabinet", 90, null],
  [37, "CFB 6433 XH", null, "under-cabinet", 60, null],
] as const;

const manufacturerModels: readonly RangeHoodModel[] = [
  ...elicaRows.map(([page, designation, model, installation, kind]): RangeHoodModel => ({
    brand: "Elica", model, designation, installation, kind: kind ?? undefined, market: "Италия",
    source: `${elicaCatalogue}#page=${page}`, sourceType: "manufacturer-catalogue",
  })),
  ...elbaRows.map(([page, model, kind, installation, widthCm, controls, ventilation]): RangeHoodModel => ({
    brand: "ELBA", model, kind: kind ?? undefined, installation, widthCm: widthCm ?? undefined,
    controls: controls ?? undefined, ventilation: ventilation ?? undefined, market: "Экспортный каталог ELBA",
    source: `${elbaCatalogue}#page=${page}`, sourceType: "manufacturer-catalogue",
  })),
  ...bekoRows.map(([page, model, kind, installation, widthCm, controls]): RangeHoodModel => ({
    brand: "Beko", model, kind: kind ?? undefined, installation, widthCm, controls: controls ?? undefined,
    market: "Каталог Beko Gulf", source: `${bekoCatalogue}#page=${page}`, sourceType: "manufacturer-catalogue",
  })),
];

const faberManual = "https://raw.githubusercontent.com/Bobsilvio/faber-smoke-hood-esp32/606915b047b7b9c4277e68f1a26228cc96c627ea/manual/FABER%20ILMA%20X%20A90.pdf";

const manualModels: readonly RangeHoodModel[] = [{
  brand: "Faber", model: "ILMA X A90", source: faberManual, sourceType: "manufacturer-manual",
  manual: {url:faberManual,language:"en",type:"operation-installation"},
},{
  brand: "Electrolux",
  model: "LFG716X",
  source: `${electroluxManual}#page=1`,
  sourceType: "manufacturer-manual",
  manual: { url: electroluxManual, language: "en", type: "operation" },
}];

const archivedModels: readonly RangeHoodModel[] = serbiaRangeHoodRows.map(([brand, model, kind, installation, widthCm, source, sourceArchiveId]) => ({
  brand, model, kind: kind ?? undefined, installation: installation ?? undefined, widthCm: widthCm ?? undefined,
  source, sourceArchiveId, market: "Сербия", sourceArchive: serbiaRangeHoodArchive, sourceType: "retailer-archive",
}));

const modelKeyPart = (value: string) => value.normalize("NFKC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");
const modelKey = ({ brand, model }: RangeHoodModel) => `${modelKeyPart(brand)}:${modelKeyPart(model)}`;
const catalogueAliases = new Map(elicaRows.map(([, designation, model]) => [modelKeyPart(designation), model]));
const modelIndex = new Map(archivedModels.map(entry => {
  const model = entry.brand === "Elica" ? catalogueAliases.get(modelKeyPart(entry.model)) ?? entry.model : entry.model;
  return [modelKey({ ...entry, model }), entry];
}));
for (const entry of [...manufacturerModels, ...manualModels]) {
  const key = modelKey(entry);
  modelIndex.set(key, { ...modelIndex.get(key), ...entry });
}

export const rangeHoodModels: readonly RangeHoodModel[] = [...modelIndex.values()].sort((a, b) =>
  a.brand.localeCompare(b.brand, "ru") || a.model.localeCompare(b.model, "ru", { numeric: true }),
);
