import type { Metadata } from "next";
import { absoluteUrl } from "@/lib/seo";
import { refrigeratorErrorCodes } from "@/lib/refrigerator-error-codes";
import { refrigeratorModels } from "@/lib/refrigerator-catalog";
import { refrigeratorImage, refrigeratorPath, refrigeratorGuide, refrigeratorTypes } from "@/lib/refrigerator-content";

export const refrigeratorSlug = (value: string) => value.normalize("NFKC").toLowerCase().replace(/[^\x00-\x7F]/g, letter=>`-${letter.codePointAt(0)!.toString(16)}-`).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
export const refrigeratorBrands = [...new Set([...refrigeratorModels.map(({brand}) => brand), ...refrigeratorErrorCodes.map(({brand}) => brand)])].sort((a,b) => a.localeCompare(b, "ru"));
export const refrigeratorBrandPath = (brand: string) => `${refrigeratorPath}brand/${refrigeratorSlug(brand)}/`;
export const refrigeratorFaultBase = `${refrigeratorPath}diagnostika/`;
export const refrigeratorFaultPath = (id: string) => `${refrigeratorFaultBase}${id}/`;
export const refrigeratorTypePath = (id: typeof refrigeratorTypes[number]["id"]) => `${refrigeratorPath}tip/${id}/`;
export const refrigeratorErrorPath = (id: string) => `${refrigeratorGuide}${id}/`;

export function refrigeratorMetadata(title: string, description: string, path: string): Metadata {
  return {
    title, description, alternates: { canonical: path }, robots: { index: false, follow: true },
    openGraph: { type: "website", locale: "ru_BY", title, description, url: absoluteUrl(path), images: [{ url: refrigeratorImage, alt: "Холодильник в кухонном интерьере" }] },
  };
}

export type RefrigeratorCrumb = { name: string; path: string };
export const homeCrumb = { name: "Главная", path: "/" };
export const refrigeratorCrumb = { name: "Ремонт холодильников в Гродно", path: refrigeratorPath };
export const refrigeratorGuideCrumb = { name: "Коды ошибок холодильников", path: refrigeratorGuide };
export function refrigeratorBreadcrumbs(crumbs: readonly RefrigeratorCrumb[]) {
  return {
    "@context": "https://schema.org", "@type": "BreadcrumbList",
    itemListElement: crumbs.map(({name,path}, index) => ({ "@type": "ListItem", position: index + 1, name, item: absoluteUrl(path) })),
  };
}
