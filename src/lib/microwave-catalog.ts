import { microwaveErrorManuals } from "./microwave-error-codes";
import { serbiaMicrowaveArchive, serbiaMicrowaveRows } from "../data/microwaves/serbia";

/** “microwave” identifies the appliance where the exact heating modes are unknown. */
export type MicrowaveKind = "microwave" | "solo" | "grill" | "convection" | "combination";
export type MicrowaveInstallation = "freestanding" | "built-in";
export type MicrowaveControls = "mechanical" | "electronic" | "touch";
export type MicrowaveModel = {
  brand: string;
  model: string;
  source: string;
  sourceType: "retailer-archive" | "manufacturer-manual";
  kind: MicrowaveKind;
  installation?: MicrowaveInstallation;
  controls?: MicrowaveControls;
  inverter?: boolean;
  grill?: boolean;
  convection?: boolean;
  market?: string;
  region?: string;
  sourceArchive?: string;
  sourceArchiveId?: number;
  manual?: { url: string; language: "ru" | "en" };
};

const lgOwnerManual = "https://raw.githubusercontent.com/Bhavyasri1415/Homefix_rag/bc548b395cfe01074670ec00e605d2a4d98a1357/data/microwave_oven_manual.pdf";
const samsungUserManual = "https://raw.githubusercontent.com/saumitrab/local-manual-pilot/e2bf8f21b36a1b6b11f83d62f3bca374b9d75530/resources/manuals/microwave_manual.pdf";
const samsungSmartOvenManual = "https://raw.githubusercontent.com/YashS198/Appliance-Manual-RAG/59114c0ee2d162faf9472b805e19d51fecc0bba0/manuals/samsung_microwave.pdf.pdf";
const gaggenauBmpManual = "https://raw.githubusercontent.com/fcc-ea-mirror/2ADUK/ff5e71774df384b321b6eaa51f8e2895f3e6da50/2ADUK-BMP250710/277b9ff56305f60095a843b84fc90c1c/3411225.pdf";
const gaggenauBmManual = "https://raw.githubusercontent.com/fcc-ea-mirror/2ADUK/ff5e71774df384b321b6eaa51f8e2895f3e6da50/2ADUK-BM450710/56a505b762e83b031ab07ce354e66083/2589470.pdf";

const countertopManuals = [
  ["GE", "JES737", 1, "https://raw.githubusercontent.com/fcc-ea-mirror/UHW/399137593e5b2ec239fb1cade11ddee1927b8f4c/UHW7020003/1706e2ba42d6f5166e0ad1a2ffead351/1121824.pdf"],
  ["GE", "WES0930", 1, "https://raw.githubusercontent.com/fcc-ea-mirror/UHW/399137593e5b2ec239fb1cade11ddee1927b8f4c/UHW9023005/b5bd4f1c6146c11d72bce4385410ec18/940890.pdf"],
  ["GE", "JE740", 1, "https://raw.githubusercontent.com/fcc-ea-mirror/VG8/6ab9b8263acbad85c522e2ca9d2ca3a49ad1f0b0/VG8XM720DXX/6479d615bfb4a4c34ff3c490b047391c/2053777.pdf"],
  ["Sharp", "R-248BS", 3, "https://raw.githubusercontent.com/fcc-ea-mirror/VG8/6ab9b8263acbad85c522e2ca9d2ca3a49ad1f0b0/VG8AM925AYY/03c283cfc785d14a40e72287d0a28e77/2484896.pdf"],
] as const;

const gaggenauManuals = [
  { models: ["BMP 250 710", "BMP 251 710"], url: gaggenauBmpManual },
  { models: ["BM 450 710", "BM 451 710", "BM 484 710", "BM 485 710"], url: gaggenauBmManual },
];

type ManufacturerModel = Omit<MicrowaveModel, "sourceType">;

const manualModels: readonly ManufacturerModel[] = [
  ...microwaveErrorManuals.map(({brand,model,url,source}): ManufacturerModel=>({
    brand,model,source,kind:"microwave",market:"Архив FCC (США)",manual:{url,language:"en"},
  })),
  { brand: "LG", model: "MH6842B", kind: "grill", controls: "electronic", source: `${lgOwnerManual}#page=1`, manual: { url: lgOwnerManual, language: "en" } },
  { brand: "Samsung", model: "BCE1195-S/XEU", kind: "combination", grill: true, convection: true, installation: "freestanding", controls: "electronic", source: `${samsungSmartOvenManual}#page=1`, manual: { url: samsungSmartOvenManual, language: "en" } },
  // Both regional tables on page 21 list the B, W and S suffixes explicitly.
  ...["AA", "AC"].flatMap(regionCode => ["B", "W", "S"].map((suffix): ManufacturerModel => ({
    brand: "Samsung", model: `ME16H702SE${suffix}/${regionCode}`, kind: "solo", controls: "electronic",
    region: regionCode === "AA" ? "США" : "Канада",
    source: `${samsungUserManual}#page=21`, manual: { url: samsungUserManual, language: "en" },
  }))),
  ...countertopManuals.map(([brand, model, page, url]): ManufacturerModel => ({
    brand, model, kind: "solo", installation: "freestanding", controls: "touch", market: "США",
    source: `${url}#page=${page}`, manual: { url, language: "en" },
  })),
  ...gaggenauManuals.flatMap(({ models, url }) => models.map((model): ManufacturerModel => ({
    brand: "Gaggenau", model, kind: "combination", grill: true, convection: true, installation: "built-in", market: "США",
    source: `${url}#page=1`, manual: { url, language: "en" },
  }))),
];

const archivedModels: readonly MicrowaveModel[] = serbiaMicrowaveRows.map(([brand, model, kind, installation, source, sourceArchiveId]) => ({
  brand, model, kind, installation: installation ?? undefined, source, sourceArchiveId,
  market: "Сербия", sourceArchive: serbiaMicrowaveArchive, sourceType: "retailer-archive",
}));

const modelKeyPart = (value: string) => value.normalize("NFKC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");
const modelKey = ({ brand, model }: Pick<MicrowaveModel, "brand" | "model">) => `${modelKeyPart(brand)}:${modelKeyPart(model)}`;
const modelIndex = new Map(archivedModels.map(entry => [modelKey(entry), entry]));
for (const entry of manualModels) {
  const key = modelKey(entry);
  modelIndex.set(key, { ...modelIndex.get(key), ...entry, sourceType: "manufacturer-manual" });
}

export const microwaveModels: readonly MicrowaveModel[] = [...modelIndex.values()].sort((a, b) =>
  a.brand.localeCompare(b.brand, "ru") || a.model.localeCompare(b.model, "ru", { numeric: true }),
);
