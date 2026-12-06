import type { Metadata } from "next";

export const siteUrl = "https://www.kodera.pro";
export const siteHost = new URL(siteUrl).hostname;
export const apexHost = siteHost.replace(/^www\./, "");
export const coffeeServicePath = "/grodno/remont-kofemashin/";

export const absoluteUrl = (path: string) => new URL(path, siteUrl).href;
export const indexingEnabled = process.env.VERCEL_ENV === "preview" || process.env.VERCEL_ENV === "development"
  ? false
  : process.env.CODERA_ENABLE_INDEXING === undefined
    ? process.env.VERCEL_ENV === "production"
    : process.env.CODERA_ENABLE_INDEXING === "true";

export function socialMetadata(path: string, title: string, description: string, image: string): Metadata {
  return {
    alternates: { canonical: path },
    openGraph: { type: "website", locale: "ru_BY", siteName: "Codera", url: absoluteUrl(path), title, description, images: [absoluteUrl(image)] },
    twitter: { card: "summary_large_image", title, description, images: [absoluteUrl(image)] },
  };
}

export function serializeJsonLd(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
