import { existsSync } from "node:fs";
import { join } from "node:path";

function localPhoto(directory: string, slug: string): string | undefined {
  const relativePath = `${directory}/${slug}.webp`;
  return existsSync(join(process.cwd(), "public", relativePath)) ? `/${relativePath}` : undefined;
}

export function articlePhoto(slug: string): string | undefined {
  return localPhoto("journal", slug);
}

export function articleIllustration(slug: string): string | undefined {
  return localPhoto("journal-articles", slug);
}

export function serviceCardPhoto(slug: string): string | undefined {
  return localPhoto("service-card", slug);
}
