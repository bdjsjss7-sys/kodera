import Image from "next/image";
import type { ArticleCategory } from "@/lib/articles";
import styles from "./service-guide-photo.module.css";

export function ServiceGuidePhoto({ category }: { category: ArticleCategory }) {
  return (
    <div className={styles.photo} data-category={category}>
      <Image src={`/service-guide/${category}.webp`} alt="" fill sizes="(max-width: 760px) 92vw, 640px" />
    </div>
  );
}
