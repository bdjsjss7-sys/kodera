import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
 metadataBase: new URL("https://codera.by"),
 title:{default:"Codera — выездной ремонт бытовой техники",template:"%s | Codera"},
 description:"Ремонт бытовой техники на дому. Выбор услуги и города, понятные условия и связь с мастером.",
 robots:{index:false,follow:true}
};
export default function RootLayout({children}:{children:React.ReactNode}){
 return <html lang="ru"><body>{children}</body></html>;
}
