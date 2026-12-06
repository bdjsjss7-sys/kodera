import Image from "next/image";
export function HeroPhoto(){return <>
<Image className="premium-machine-image" src="/coffee-hero-hq.webp" alt="Современная автоматическая кофемашина с двумя чашками эспрессо" width={1083} height={1045} loading="eager" fetchPriority="high"/>
<span className="premium-image-filter" aria-hidden="true"/>
</>}