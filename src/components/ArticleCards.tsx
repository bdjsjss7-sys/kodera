import Link from "next/link";
import { ArrowUpRight, BookOpen } from "lucide-react";
import { articles, type ArticleCategory } from "@/lib/articles";
import { serviceCardPhoto } from "@/app/poleznoe/article-photos";
import { ArticleCard } from "./ArticleCard";
import { ServiceGuidePhoto } from "./ServiceGuidePhoto";

export { ArticleCard } from "./ArticleCard";

export function ArticleCards({ category, showCover = false }: { category?: ArticleCategory; showCover?: boolean }) {
  const list = category
    ? articles.filter(article => article.category === category)
    : articles.filter((_, index) => index % 3 === 0);

  return (
    <section className="cd-article-section" aria-label="Полезные материалы">
      <div className="cd-article-wrap">
        <div className="cd-article-heading">
          <div>
            <span className="cd-article-kicker"><BookOpen size={18} aria-hidden /> ЖУРНАЛ CODERA</span>
            <h2>Полезно знать</h2>
            <p>Практические рекомендации по эксплуатации, уходу и выбору техники.</p>
          </div>
          <Link className="cd-article-all" href="/poleznoe/">Все материалы <ArrowUpRight size={18} aria-hidden /></Link>
        </div>
        {showCover && category && <ServiceGuidePhoto category={category} />}
        <div className="cd-article-grid">
          {list.map(article => (
            <ArticleCard
              key={article.slug}
              article={article}
              image={showCover ? serviceCardPhoto(article.slug) : undefined}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
