export type RemainingSection = {
  slug: "remont-parogeneratorov" | "remont-kondicionerov" | "remont-vodonagrevateley";
  guide: string;
  title: string;
  label: string;
  intro: string;
  types: readonly (readonly [string, string, string])[];
  models: readonly {
    brand: string;
    model: string;
    kind: string;
    source: string;
    manual?: string;
    language?: string;
  }[];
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
