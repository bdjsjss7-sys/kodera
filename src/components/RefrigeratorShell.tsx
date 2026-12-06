import { CoderaWordmark } from "@/components/CoderaWordmark";
import Link from "next/link";
import { Phone } from "lucide-react";
import { phone, phoneDisplay } from "@/lib/catalog";
import { refrigeratorPath } from "@/lib/refrigerator-content";
import { refrigeratorBreadcrumbs, type RefrigeratorCrumb } from "@/lib/refrigerator-routes";
import "./refrigerator.css";

export function RefrigeratorFooter() {
  return <footer className="footer"><div className="container footer-inner fr-footer">
    <Link href="/" className="logo"><CoderaWordmark /></Link>
    <p>Выездной сервис бытовой техники · Гродно</p>
    <a href={`tel:${phone}`}><Phone size={17}/> {phoneDisplay}</a>
  </div></footer>;
}

export function RefrigeratorSchema({crumbs}: {crumbs: readonly RefrigeratorCrumb[]}) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(refrigeratorBreadcrumbs(crumbs)).replace(/</g,"\\u003c")}}/>;
}

export function RefrigeratorDetail({crumbs,title,description,children}: {
  crumbs: readonly RefrigeratorCrumb[]; title: string; description: string; children: React.ReactNode;
}) {
  return <div className="refrigerator-page">
    <RefrigeratorSchema crumbs={crumbs}/>
    <header className="topbar"><div className="container top-inner">
      <Link href="/" className="logo"><CoderaWordmark /></Link>
      <Link href={refrigeratorPath}>Ремонт в Гродно</Link>
      <a className="top-phone" href={`tel:${phone}`}><Phone size={16}/> {phoneDisplay}</a>
    </div></header>
    <main>
      <div className="fr-detail-hero"><div className="container">
        <nav className="fr-crumbs" aria-label="Хлебные крошки">{crumbs.map(({name,path},index)=>index===crumbs.length-1 ? <span key={path} aria-current="page">{name}</span> : <Link key={path} href={path}>{name}</Link>)}</nav>
        <h1>{title}</h1><p>{description}</p>
      </div></div>
      <div className="section container fr-detail-content">{children}</div>
    </main>
    <RefrigeratorFooter/>
  </div>;
}
