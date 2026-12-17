import { applianceTypes } from "./catalog";

type Appliance = (typeof applianceTypes)[number][0];

export const publishedServiceSlugs = [
  "remont-kofemashin", "remont-stiralnyh-mashin", "remont-posudomoechnyh-mashin",
  "remont-sushilnyh-mashin", "remont-robotov-pylesosov", "remont-pylesosov",
  "remont-duhovyh-shkafov", "remont-varochnyh-paneley", "remont-elektroplit",
  "remont-gazovyh-plit", "remont-vytyazhek",
] as const satisfies readonly Appliance[];

// Commercial launch and indexing are separate review decisions.
export const previewServiceSlugs = [
  "uslugi-santehnika", "uslugi-elektrika",
  "remont-holodilnikov", "remont-mikrovolnovok", "remont-parogeneratorov", "remont-kondicionerov", "remont-vodonagrevateley",
] as const satisfies readonly Appliance[];

const indexed = [
  "remont-kofemashin", "remont-stiralnyh-mashin", "remont-posudomoechnyh-mashin",
  "remont-sushilnyh-mashin", "remont-robotov-pylesosov", "remont-pylesosov",
] as const satisfies readonly (typeof publishedServiceSlugs)[number][];

export function servicePath(slug: Appliance) {
  return `/grodno/${slug}/` as const;
}

export const indexableServices = indexed.map(servicePath);
