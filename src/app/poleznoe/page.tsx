import type { Metadata } from "next";
import Link from "next/link";
import { ArticleDirectory } from "@/components/ArticleDirectory";
import { CoderaWordmark } from "@/components/CoderaWordmark";
import { articles } from "@/lib/articles";
import { socialMetadata } from "@/lib/seo";
import { articlePhoto } from "./article-photos";

const title = "Полезные материалы о бытовой технике";
const description = "Практические рекомендации по уходу, эксплуатации и выбору бытовой техники.";

export const metadata: Metadata = {
  title,
  description,
  ...socialMetadata("/poleznoe/", `${title} | Codera`, description, "/home/appliances.webp"),
  robots: { index: false, follow: true },
};

export default function Page() {
  const photos = Object.fromEntries(articles.flatMap(({ slug }) => {
    const photo = articlePhoto(slug);
    return photo ? [[slug, photo]] : [];
  }));

  return (
    <main className="cd-journal">
      <header className="cd-journal-header">
        <div className="cd-article-wrap">
          <Link href="/" className="logo"><CoderaWordmark /></Link>
          <Link href="/">Все услуги</Link>
        </div>
      </header>
      <section className="cd-journal-hero">
        <div className="cd-article-wrap">
          <nav aria-label="Хлебные крошки"><Link href="/">Главная</Link> / Полезные материалы</nav>
          <span className="cd-article-kicker">ЖУРНАЛ CODERA</span>
          <h1>Техника без загадок</h1>
          <p>Уход, эксплуатация и осознанный выбор бытовой техники. Рекомендации без опасной разборки и универсальных обещаний.</p>
          <div className="cd-journal-links">
            <Link href="/instrukcii/">Найти руководство по модели →</Link>
            <Link href="/#services">Выбрать услугу →</Link>
          </div>
        </div>
      </section>
      <section className="cd-article-wrap cd-journal-list">
        <h2>Все материалы</h2>
        <ArticleDirectory photos={photos} />
      </section>
    </main>
  );
}
