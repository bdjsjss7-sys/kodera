import { serbiaArchiveRows, serbiaArchiveSource } from "../data/refrigerators/serbia";

export type RefrigeratorKind =
  | "single" | "double" | "multi" | "side-by-side" | "french-door" | "built-in"
  | "upright-freezer" | "chest-freezer" | "refrigerator" | "freezer";

export type RefrigeratorModel = {
  brand: string;
  model: string;
  kind: RefrigeratorKind;
  source: string;
  /** A verified archival copy when the upstream retailer is unavailable. */
  sourceArchive?: string;
  /** Original product id in the archival database. */
  sourceArchiveId?: number;
  /** Country or region of the published catalogue, as distinct from the service area. */
  market?: string;
  /** Regional designation supplied by the manufacturer, when explicitly known. */
  region?: string;
  manual?: { url: string; language: "ru" | "en" };
};

const samsungManual =
  "https://raw.githubusercontent.com/saumitrab/local-manual-pilot/e2bf8f21b36a1b6b11f83d62f3bca374b9d75530/resources/manuals/refrigerator_manual.pdf";
const lgManual =
  "https://raw.githubusercontent.com/shawnwilson2299/Mistri-Ai/b1eb0fa52a07c3a150d9111ca4fe80cf50cefbee/lg_manual.pdf";

const manualModels: readonly RefrigeratorModel[] = [
  {
    brand: "Samsung",
    model: "RS27T5561SR",
    kind: "side-by-side",
    source: `${samsungManual}#page=75`,
    region: "США и Канада",
    manual: { url: samsungManual, language: "en" },
  },
  {
    brand: "LG",
    model: "LPXS30866D",
    kind: "french-door",
    source: `${lgManual}#page=1`,
    manual: { url: lgManual, language: "en" },
  },
];

const bekoCatalogue =
  "https://raw.githubusercontent.com/regonlykc-debug/ShowRoom/6ac09f3c8a2d4cb08fc40765dd2fff0d0f953da7/pdfs/beko/beko-freestanding-2025.pdf";

const bekoCatalogueRows: readonly [page: number, kind: RefrigeratorKind, models: readonly string[]][] = [
  [12, "french-door", ["GNO46622XPN"]],
  [13, "side-by-side", ["GNE753DIX", "GNE741S", "GNE741PP", "GN156320XP"]],
  [14, "double", ["RDNE850L22X", "DN170123XP", "RDNE650S", "RDNG55M20TSX"]],
  [15, "double", ["RDNE455M20W", "RDNG55M20TSW", "RDNG455DI", "RDNE455M20X"]],
  [16, "double", ["RDNG49M20SX", "RDNG420DI", "RDNG455S", "RDNG455DDI"]],
  [17, "double", ["RDNG420S", "RDNE350K30XBN", "RDNE350K30WBN", "RDNT300XS"]],
  [18, "double", ["RDNE400CS"]],
  [18, "upright-freezer", ["RFNE360X", "RFNE360W", "RFNE291S"]],
  [19, "single", ["RLNE500DX", "RLNE500X", "RSNE500DW"]],
  [19, "chest-freezer", ["C400-HC-GCCH"]],
];

const manufacturerModels: readonly RefrigeratorModel[] = bekoCatalogueRows.flatMap(([page, kind, models]) =>
  models.map(model => ({
    brand: "Beko",
    model,
    kind,
    source: `${bekoCatalogue}#page=${page}`,
    market: "Каталог Beko Gulf",
  })),
);

const archivalModels: readonly RefrigeratorModel[] = serbiaArchiveRows.map(([brand, model, kind, source, sourceArchiveId]) => ({
  brand,
  model,
  kind,
  source,
  sourceArchive: serbiaArchiveSource,
  sourceArchiveId,
  market: "Сербия",
}));

/** Ignore spacing and punctuation in an index, preserving every letter and digit. */
const normalizeModelKey = (value: string) => value.normalize("NFKC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");
const modelKey = ({ brand, model }: RefrigeratorModel) => `${normalizeModelKey(brand)}/${normalizeModelKey(model)}`;

const modelIndex = new Map(archivalModels.map(entry => [modelKey(entry), entry]));
for (const entry of [...manufacturerModels, ...manualModels]) {
  modelIndex.set(modelKey(entry), entry);
}

export const refrigeratorModels: readonly RefrigeratorModel[] = [...modelIndex.values()].sort((a, b) =>
  a.brand.localeCompare(b.brand, "ru") || a.model.localeCompare(b.model, "ru", { numeric: true }),
);
