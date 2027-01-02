"use client";

import Image, { type ImageProps } from "next/image";
import { localReferencePhotos } from "@/lib/reference-local";
import { useState } from "react";

/** Show a useful original-source link when a referenced external photo fails. */
export function ReferencePhoto({ src, alt, ...props }: ImageProps & { src: string }) {
  const [unavailable, setUnavailable] = useState(false);
  return unavailable
    ? <a className="cd-reference-photo-unavailable" href={src} target="_blank" rel="noopener noreferrer">Открыть справочную фотографию в источнике</a>
    : <Image {...props} src={localReferencePhotos[src] ?? src} alt={alt} unoptimized onError={() => setUnavailable(true)} />;
}
