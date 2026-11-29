import type { MetadataRoute } from "next";
import { indexingEnabled, absoluteUrl, coffeeServicePath } from "@/lib/seo";
import {publishedBrandPages,publishedErrorPages,publishedGuidePages,guideIndexApproved} from "@/lib/coffee-routes";
import {dishwasherPublishedPaths} from "@/lib/dishwasher-routes";
export default function sitemap(): MetadataRoute.Sitemap {
 if(!indexingEnabled) return [];
 return ["/",coffeeServicePath,"/grodno/remont-stiralnyh-mashin/","/grodno/remont-posudomoechnyh-mashin/","/grodno/remont-sushilnyh-mashin/","/grodno/remont-robotov-pylesosov/","/grodno/remont-pylesosov/",...(guideIndexApproved?["/spravochnik/kofemashiny/"]:[]),...publishedBrandPages,...publishedGuidePages,...publishedErrorPages,...dishwasherPublishedPaths].map(path=>({url:absoluteUrl(path)}));
}
