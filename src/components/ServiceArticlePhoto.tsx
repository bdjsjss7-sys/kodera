import Image from "next/image";
import { serviceCardPhoto } from "@/app/poleznoe/article-photos";
import styles from "./service-article-photo.module.css";

export function ServiceArticlePhoto({ slug }: { slug: string }) {
  const image = serviceCardPhoto(slug);
  if (!image) return null;

  return (
    <div className={styles.frame}>
      <Image src={image} alt="" fill sizes="(max-width: 760px) 94vw, (max-width: 1100px) 46vw, 430px" />
    </div>
  );
}
