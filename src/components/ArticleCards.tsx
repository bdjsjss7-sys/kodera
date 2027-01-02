import { ServiceGuidePhoto } from "./ServiceGuidePhoto";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, BookOpen } from "lucide-react";
import cardStyles from "@/app/poleznoe/article-card.module.css";
import { articles, articlePath, categoryInfo, type Article, type ArticleCategory } from "@/lib/articles";

type ArticleCardProps = { article: Article; image?: string };

export function ArticleCard({ article, image }: ArticleCardProps) {
  const [, category] = categoryInfo(article.category);
  const words = article.sections.flatMap(section => section.text.trim().split(/\s+/)).length;
  const minutes = Math.max(1, Math.ceil(words / 160));

  return (
    <Link className="cd-article-card" href={articlePath(article)}>
      {image && (
        <div className={cardStyles.photo}>
          <Image
            src={image}
            alt=""
            fill
            sizes="(max-width: 540px) 100vw, (max-width: 850px) 50vw, (max-width: 1280px) 33vw, 400px"
          />
        </div>
      )}
      <div className="cd-article-copy">
        <span className={cardStyles.kind}>{article.kind}</span>
        <small>{category} · {minutes} мин чтения</small>
        <h3>{article.title}</h3>
        <p>{article.description}</p>
        <span className="cd-article-more">Читать материал <ArrowUpRight size={17} aria-hidden /></span>
      </div>
    </Link>
  );
}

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
          {list.map(article => <ArticleCard key={article.slug} article={article} />)}
        </div>
      </div>
    </section>
  );
}
