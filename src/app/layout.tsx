import type { Metadata } from "next";
import { CoderaAnalytics } from "@/components/CoderaAnalytics";
import "./globals.css";
import "./articles.css";
import "./oven.css";
import "./manuals.css";
import "./hob.css";
import {siteUrl,indexingEnabled} from "@/lib/seo";
export const metadata: Metadata = {
 metadataBase: new URL(siteUrl),
 title:{default:"Codera — выездной ремонт бытовой техники",template:"%s | Codera"},
 description:"Ремонт бытовой техники на дому. Выбор услуги и города, понятные условия и связь с мастером.",
 robots:{index:indexingEnabled,follow:true},
 icons:{icon:"/brand/codera-icon.svg"},
 verification: process.env.CODERA_GOOGLE_SITE_VERIFICATION ? { google: process.env.CODERA_GOOGLE_SITE_VERIFICATION } : undefined
};
export default function RootLayout({children}:{children:React.ReactNode}){
 return <html lang="ru-BY"><body>{children}<footer className="site-legal-footer"><nav aria-label="Разделы Codera"><a href="/#services">Все услуги</a><a href="/instrukcii/">Инструкции</a><a href="/poleznoe/">Журнал</a><a href="/privacy/">Политика обработки персональных данных</a></nav></footer>{process.env.VERCEL_ENV === "production" && <CoderaAnalytics measurementId={process.env.NEXT_PUBLIC_CODERA_GA4_ID} adsDestination={process.env.NEXT_PUBLIC_CODERA_ADS_LEAD_DESTINATION} />}</body></html>;
}
