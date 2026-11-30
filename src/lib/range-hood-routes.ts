import type { Metadata } from "next";
import { absoluteUrl } from "@/lib/seo";
import { rangeHoodErrorCodes } from "@/lib/range-hood-error-codes";
import { rangeHoodModels } from "@/lib/range-hood-catalog";
import { rangeHoodImage, rangeHoodPath, rangeHoodGuide, rangeHoodTypes } from "@/lib/range-hood-content";

export const rangeHoodSlug = (value: string) => value.normalize("NFKC").toLowerCase().replace(/[^\x00-\x7F]/g, letter=>`-${letter.codePointAt(0)!.toString(16)}-`).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
export const rangeHoodBrands = [...new Set([...rangeHoodModels.map(({brand}) => brand), ...rangeHoodErrorCodes.map(({brand}) => brand)])].sort((a,b) => a.localeCompare(b, "ru"));
export const rangeHoodBrandPath = (brand: string) => `${rangeHoodPath}brand/${rangeHoodSlug(brand)}/`;
export const rangeHoodFaultBase = `${rangeHoodPath}diagnostika/`;
export const rangeHoodFaultPath = (id: string) => `${rangeHoodFaultBase}${id}/`;
export const rangeHoodTypePath = (id: typeof rangeHoodTypes[number]["id"]) => `${rangeHoodPath}tip/${id}/`;
export const rangeHoodErrorPath = (id: string) => `${rangeHoodGuide}${id}/`;

export function rangeHoodMetadata(title: string, description: string, path: string): Metadata {
  return {
    title, description, alternates: { canonical: path }, robots: { index: false, follow: true },
    openGraph: { type: "website", locale: "ru_BY", title, description, url: absoluteUrl(path), images: [{ url: rangeHoodImage, alt: "Кухонная вытяжка в интерьере" }] },
  };
}

export type RangeHoodCrumb = { name: string; path: string };
export const homeCrumb = { name: "Главная", path: "/" };
export const rangeHoodCrumb = { name: "Ремонт кухонных вытяжек в Гродно", path: rangeHoodPath };
export const rangeHoodGuideCrumb = { name: "Коды и индикаторы вытяжек", path: rangeHoodGuide };
export function rangeHoodBreadcrumbs(crumbs: readonly RangeHoodCrumb[]) {
  return {
    "@context": "https://schema.org", "@type": "BreadcrumbList",
    itemListElement: crumbs.map(({name,path}, index) => ({ "@type": "ListItem", position: index + 1, name, item: absoluteUrl(path) })),
  };
}
