import type { MetadataRoute } from "next";
import { indexingEnabled, absoluteUrl, coffeeServicePath } from "@/lib/seo";
import {publishedBrandPages,publishedErrorPages,publishedGuidePages,guideIndexApproved} from "@/lib/coffee-routes";
export default function sitemap(): MetadataRoute.Sitemap {
 if(!indexingEnabled) return [];
 return ["/",coffeeServicePath,"/grodno/remont-stiralnyh-mashin/","/grodno/remont-posudomoechnyh-mashin/",...(guideIndexApproved?["/spravochnik/kofemashiny/"]:[]),...publishedBrandPages,...publishedGuidePages,...publishedErrorPages].map(path=>({url:absoluteUrl(path)}));
}
