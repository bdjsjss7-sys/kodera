import type { MetadataRoute } from "next";
import { indexingEnabled, absoluteUrl, coffeeServicePath } from "@/lib/seo";
import {publishedBrandPages,publishedErrorPages} from "@/lib/coffee-routes";
export default function sitemap(): MetadataRoute.Sitemap {
 if(!indexingEnabled) return [];
 return ["/",coffeeServicePath,"/spravochnik/kofemashiny/",...publishedBrandPages,...publishedErrorPages].map(path=>({url:absoluteUrl(path)}));
}
