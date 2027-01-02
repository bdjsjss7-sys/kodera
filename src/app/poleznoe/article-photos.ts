import { existsSync } from "node:fs";
import { join } from "node:path";

export function articlePhoto(slug: string): string | undefined {
  const relativePath = `journal/${slug}.webp`;
  return existsSync(join(process.cwd(), "public", relativePath)) ? `/${relativePath}` : undefined;
}

export function articleIllustration(slug: string): string | undefined {
  const relativePath = `journal-articles/${slug}.webp`;
  return existsSync(join(process.cwd(), "public", relativePath)) ? `/${relativePath}` : undefined;
}
