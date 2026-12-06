import Image from "next/image";
import { findBrandLogo } from "@/lib/brand-library";

export function LocalBrandLogo({ name }: { name: string }) {
  const logo = findBrandLogo(name);
  if (!logo) return <span className="cd-brand-fallback">{name}</span>;
  return <span className={`cd-brand-logo cd-brand-logo--${logo.surface}`}>
    <Image src={logo.asset} alt={name} width={156} height={46} unoptimized />
  </span>;
}
