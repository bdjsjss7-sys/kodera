import { CoderaWordmark } from "@/components/CoderaWordmark";
import Link from "next/link";
import { Phone } from "lucide-react";
import { phone, phoneDisplay } from "@/lib/catalog";
import { microwavePath } from "@/lib/microwave-content";
import { microwaveBreadcrumbs, type MicrowaveCrumb } from "@/lib/microwave-routes";
import "./microwave.css";

export function MicrowaveFooter() {
  return <footer className="footer"><div className="container footer-inner mw-footer">
    <Link href="/" className="logo"><CoderaWordmark /></Link>
    <p>Выездной сервис бытовой техники · Гродно</p>
    <a href={`tel:${phone}`}><Phone size={17}/> {phoneDisplay}</a>
  </div></footer>;
}

export function MicrowaveSchema({crumbs}: {crumbs: readonly MicrowaveCrumb[]}) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(microwaveBreadcrumbs(crumbs)).replace(/</g,"\\u003c")}}/>;
}

export function MicrowaveDetail({crumbs,title,description,children}: {
  crumbs: readonly MicrowaveCrumb[]; title: string; description: string; children: React.ReactNode;
}) {
  return <div className="microwave-page">
    <MicrowaveSchema crumbs={crumbs}/>
    <header className="topbar"><div className="container top-inner">
      <Link href="/" className="logo"><CoderaWordmark /></Link>
      <Link href={microwavePath}>Ремонт в Гродно</Link>
      <a className="top-phone" href={`tel:${phone}`}><Phone size={16}/> {phoneDisplay}</a>
    </div></header>
    <main>
      <div className="mw-detail-hero"><div className="container">
        <nav className="mw-crumbs" aria-label="Хлебные крошки">{crumbs.map(({name,path},index)=>index===crumbs.length-1 ? <span key={path} aria-current="page">{name}</span> : <Link key={path} href={path}>{name}</Link>)}</nav>
        <h1>{title}</h1><p>{description}</p>
      </div></div>
      <div className="section container mw-detail-content">{children}</div>
    </main>
    <MicrowaveFooter/>
  </div>;
}
