import { CoderaWordmark } from "@/components/CoderaWordmark";
import Link from "next/link";
import { Phone } from "lucide-react";
import { phone, phoneDisplay } from "@/lib/catalog";
import { rangeHoodPath } from "@/lib/range-hood-content";
import { rangeHoodBreadcrumbs, type RangeHoodCrumb } from "@/lib/range-hood-routes";
import "./range-hood.css";

export function RangeHoodFooter() {
  return <footer className="footer"><div className="container footer-inner rh-footer">
    <Link href="/" className="logo"><CoderaWordmark /></Link>
    <p>Выездной сервис бытовой техники · Гродно</p>
    <a href={`tel:${phone}`}><Phone size={17}/> {phoneDisplay}</a>
  </div></footer>;
}

export function RangeHoodSchema({crumbs}: {crumbs: readonly RangeHoodCrumb[]}) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(rangeHoodBreadcrumbs(crumbs)).replace(/</g,"\\u003c")}}/>;
}

export function RangeHoodDetail({crumbs,title,description,children}: {
  crumbs: readonly RangeHoodCrumb[]; title: string; description: string; children: React.ReactNode;
}) {
  return <div className="range-hood-page">
    <RangeHoodSchema crumbs={crumbs}/>
    <header className="topbar"><div className="container top-inner">
      <Link href="/" className="logo"><CoderaWordmark /></Link>
      <Link href={rangeHoodPath}>Ремонт в Гродно</Link>
      <a className="top-phone" href={`tel:${phone}`}><Phone size={16}/> {phoneDisplay}</a>
    </div></header>
    <main>
      <div className="rh-detail-hero"><div className="container">
        <nav className="rh-crumbs" aria-label="Хлебные крошки">{crumbs.map(({name,path},index)=>index===crumbs.length-1 ? <span key={path} aria-current="page">{name}</span> : <Link key={path} href={path}>{name}</Link>)}</nav>
        <h1>{title}</h1><p>{description}</p>
      </div></div>
      <div className="section container rh-detail-content">{children}</div>
    </main>
    <RangeHoodFooter/>
  </div>;
}
