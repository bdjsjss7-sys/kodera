export type Trade = {
  slug: "uslugi-santehnika" | "uslugi-elektrika";
  title: string;
  intro: string;
  safety: string;
  hero: string;
  brands: string[];
  related: [string, string][];
  groups: [
    equipment: string,
    alt: string,
    measure: string,
    ...jobs: string[],
  ][];
  faults: [
    group: number,
    symptom: string,
    cause: string,
    test: string,
    work: string,
    cost: string,
  ][];
  faq: [string, string][];
  steps: string[];
};
export const rates: Record<Trade["slug"], Partial<Record<string, number>>> = {
  "uslugi-santehnika": {},
  "uslugi-elektrika": {},
};
