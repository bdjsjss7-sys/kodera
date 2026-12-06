import Image from "next/image";

export function CoderaWordmark({ light = false }: { light?: boolean }) {
  return <Image className="cd-site-wordmark" src={`/brand/codera-horizontal-${light ? "light" : "dark"}.svg`} alt="Codera" width={265} height={76} unoptimized />;
}
