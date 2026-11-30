export type GasRangeModel = {
  brand: string;
  model: string;
  kind: "gas" | "mixed";
  source: string;
  manual?: { url: string; language: "ru" | "en" };
};

// Public catalogue of a retailer in Uzbekistan, pinned to the reviewed revision.
// Source links document listings and oven type, not availability in Belarus.
const gefestRetailCatalogue =
  "https://github.com/lasthero24102001/GEFESTOFFICIALWEBSITE/blob/d883d435fa979cb2d5977cded6b611f8f04a93d0/index.html";

const gefestEntries = [
  ["ПГ 6100-01 0300", "gas", 402],
  ["ПГ 6100-01 0301", "gas", 429],
  ["ПГ 6100-02 0305", "gas", 456],
  ["ПГ 6100-02 0306", "gas", 483],
  ["ПГ 6100-02 0307", "gas", 510],
  ["ПГ 6100-02 0308", "gas", 537],
  ["ПГ 6100-02 0309", "gas", 564],
  ["ПГ 6100-02 0310", "gas", 591],
  ["ПГ 6100-02 0386", "gas", 618],
  ["ПГ 6100-03", "gas", 645],
  ["ПГ 6100-03 0084", "gas", 672],
  ["ПГ 6100-03 0004", "gas", 699],
  ["ПГ 6100-03 0279", "gas", 726],
  ["ПГ 6300-02 0340", "gas", 753],
  ["ПГ 6300-02 0347", "gas", 807],
  ["ПГ 6300-03 0040", "gas", 834],
  ["ПГ 6300-03 0046", "gas", 845],
  ["ПГ 6300-03 0047", "gas", 873],
  ["ПГ 6300-03 0053", "gas", 901],
  ["ПГ 5100-02 0309", "gas", 956],
  ["ПГ 5100-02 0310", "gas", 984],
  ["ПГ 5100-03 0004", "gas", 1011],
  ["ПГ 5300-03 0040", "gas", 1039],
  ["ПГ 5300-03 0046", "gas", 1067],
  ["ПГ 50M04K83", "gas", 1095],
  ["ПГ 50M04K73", "gas", 1122],
  ["ПГ 50M02K73", "gas", 1149],
  ["ПГ 50M02K83", "gas", 1176],
  ["ПГ 6300-02 0340T", "gas", 1203],
  ["ПГ 6300-02 0346T", "gas", 1230],
  ["ПГ 6100-02 0394T", "gas", 1257],
  ["ПГ 6100-03 S004", "gas", 1284],
  ["ПГ 6300-03 S046T", "gas", 1311],
  ["ПГ 6300-03 S040T", "gas", 1338],
  ["ПГ 6300-03 S053T", "gas", 1365],
  ["ПГЭ 6302-03 S040T", "mixed", 1392],
  ["ПГЭ 6302-03 S046T", "mixed", 1419],
  ["ПГЭ 6302-03 S053T", "mixed", 1446],
  ["ПГЭ 6302-04 S040T", "mixed", 1473],
  ["ПГЭ 6302-04 S046T", "mixed", 1501],
  ["ПГЭ 6302-04 S0267", "mixed", 1528],
  ["ПГЭ 6502-03 S0244", "mixed", 1555],
] as const;

export const gasRangeModels: readonly GasRangeModel[] = gefestEntries.map(([model, kind, line]) => ({
  brand: "GEFEST",
  model,
  kind,
  source: `${gefestRetailCatalogue}#L${line}`,
}));
