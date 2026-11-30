import type { Metadata } from "next";
import { absoluteUrl } from "@/lib/seo";

export function gasRangeMetadata(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    robots: { index: false, follow: true },
    openGraph: {
      type: "website", locale: "ru_BY", title, description, url: absoluteUrl(path),
      images: [{ url: "/gas-range/hero-v2.webp", width: 1536, height: 1024, alt: "Отдельно стоящая плита с газовыми конфорками и духовкой" }],
    },
  };
}

export function gasPageSchema(
  name: string, path: string, crumbs: ReadonlyArray<readonly [name: string, path: string]>,
) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebPage", name, url: absoluteUrl(path), inLanguage: "ru-BY" },
      {
        "@type": "BreadcrumbList",
        itemListElement: crumbs.map(([label, url], index) => ({
          "@type": "ListItem", position: index + 1, name: label, item: absoluteUrl(url),
        })),
      },
    ],
  };
}
