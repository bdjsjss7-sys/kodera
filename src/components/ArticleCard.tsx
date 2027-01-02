import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import cardStyles from "@/app/poleznoe/article-card.module.css";
import { articlePath, categoryInfo, type Article } from "@/lib/articles";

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
