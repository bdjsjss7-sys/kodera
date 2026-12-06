import type { MetadataRoute } from "next";
import { indexingEnabled, absoluteUrl } from "@/lib/seo";
import { indexableServices } from "@/lib/service-registry";
import { publishedBrandPages, publishedErrorPages, publishedGuidePages, guideIndexApproved } from "@/lib/coffee-routes";
import { dishwasherPublishedPaths } from "@/lib/dishwasher-routes";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!indexingEnabled) return [];
  const paths = new Set([
    "/", ...indexableServices, ...(guideIndexApproved ? ["/spravochnik/kofemashiny/"] : []),
    ...publishedBrandPages, ...publishedGuidePages, ...publishedErrorPages, ...dishwasherPublishedPaths,
  ]);
  return [...paths].map(path => ({ url: absoluteUrl(path) }));
}
