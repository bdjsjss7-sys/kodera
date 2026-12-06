import type { Metadata } from "next";
import { absoluteUrl } from "@/lib/seo";
import { microwaveErrorCodes } from "@/lib/microwave-error-codes";
import { microwaveModels } from "@/lib/microwave-catalog";
import { microwaveImage, microwavePath, microwaveGuide, microwaveTypes } from "@/lib/microwave-content";

export const microwaveSlug = (value: string) => value.normalize("NFKC").toLowerCase().replace(/[^\x00-\x7F]/g, letter=>`-${letter.codePointAt(0)!.toString(16)}-`).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
export const microwaveBrands = [...new Set([...microwaveModels.map(({brand}) => brand), ...microwaveErrorCodes.map(({brand}) => brand)])].sort((a,b) => a.localeCompare(b, "ru"));
export const microwaveBrandPath = (brand: string) => `${microwavePath}brand/${microwaveSlug(brand)}/`;
export const microwaveFaultBase = `${microwavePath}diagnostika/`;
export const microwaveFaultPath = (id: string) => `${microwaveFaultBase}${id}/`;
export const microwaveTypePath = (id: typeof microwaveTypes[number]["id"]) => `${microwavePath}tip/${id}/`;
export const microwaveErrorPath = (id: string) => `${microwaveGuide}${id}/`;

export function microwaveMetadata(title: string, description: string, path: string): Metadata {
  return {
    title, description, alternates: { canonical: path }, robots: { index: false, follow: true },
    openGraph: { type: "website", locale: "ru_BY", title, description, url: absoluteUrl(path), images: [{ url: microwaveImage, alt: "Микроволновая печь в кухонном интерьере" }] },
  };
}

export type MicrowaveCrumb = { name: string; path: string };
export const homeCrumb = { name: "Главная", path: "/" };
export const microwaveCrumb = { name: "Ремонт микроволновых печей в Гродно", path: microwavePath };
export const microwaveGuideCrumb = { name: "Коды ошибок микроволновых печей", path: microwaveGuide };
export function microwaveBreadcrumbs(crumbs: readonly MicrowaveCrumb[]) {
  return {
    "@context": "https://schema.org", "@type": "BreadcrumbList",
    itemListElement: crumbs.map(({name,path}, index) => ({ "@type": "ListItem", position: index + 1, name, item: absoluteUrl(path) })),
  };
}
