"use client";

import { useState } from "react";
import Image from "next/image";

type Props = {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  fill?: true;
  width?: number;
  height?: number;
};

export default function SmartImage({ src, alt, className, sizes, priority, fill, width, height }: Props) {
  const [failedSrc, setFailedSrc] = useState<string>();
  const fallback = failedSrc === src;

  if (fallback && src === "/forest-hero.webp") return null;

  return (
    <Image
      src={fallback ? "/forest-hero.webp" : src}
      alt={fallback ? "" : alt}
      {...(fill ? { fill: true } : { width: width ?? 1200, height: height ?? 1500 })}
      sizes={sizes ?? "(max-width: 768px) 100vw, 50vw"}
      priority={priority}
      onError={() => {
        if (!fallback) setFailedSrc(src);
      }}
      className={className}
    />
  );
}
