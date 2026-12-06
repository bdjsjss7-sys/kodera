import { LocalBrandLogo } from "@/components/LocalBrandLogo";

export function BrandLogo({ name }: { name: string; slug: string }) {
  return <LocalBrandLogo name={name} />;
}
