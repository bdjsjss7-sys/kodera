export type RemainingModel = {
  brand: string;
  model: string;
  kind: string;
  source: string;
  manual?: string;
  language?: string;
  manualKind?: "quick-start";
  sourceArchiveId?: number;
  market?: string;
  compressor?: "inverter";
};

export function mergeRemainingModels(...groups: (readonly RemainingModel[])[]): RemainingModel[] {
  const normalize = (value: string) => value.normalize("NFKC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");
  const entries = new Map<string, RemainingModel>();
  for (const model of groups.flat()) {
    const key = `${normalize(model.brand)}:${normalize(model.model)}`;
    const prior = entries.get(key);
    if (!prior) entries.set(key, model);
    else if (model.manual && !prior.manual) entries.set(key, { ...prior, ...model });
  }
  return [...entries.values()];
}

export type RemainingSection = {
  slug: "remont-parogeneratorov" | "remont-kondicionerov" | "remont-vodonagrevateley";
  guide: string;
  title: string;
  label: string;
  intro: string;
  types: readonly (readonly [string, string, string])[];
  models: readonly RemainingModel[];
  faults: readonly { id: string; title: string; cause: string; safe: string; check: string }[];
  works: readonly (readonly [string, string])[];
  articles: readonly (readonly [string, string])[];
  faq: readonly (readonly [string, string])[];
  codes?: readonly { code: string; model: string; meaning: string; source: string }[];
  safety: string;
};

export const remainingLibraryPaths: Record<RemainingSection["slug"], string> = {
  "remont-parogeneratorov": "/instrukcii/parogeneratory/",
  "remont-kondicionerov": "/instrukcii/kondicionery/",
  "remont-vodonagrevateley": "/instrukcii/vodonagrevateli/",
};
