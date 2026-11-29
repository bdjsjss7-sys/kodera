import type { Metadata } from "next";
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
 robots:{index:indexingEnabled,follow:true}
};
export default function RootLayout({children}:{children:React.ReactNode}){
 return <html lang="ru"><body>{children}</body></html>;
}
