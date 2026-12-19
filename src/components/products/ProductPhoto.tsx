"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const DEFAULT_FALLBACK = "/images/hongfa/catalog-p13.jpg";

function allowedSrc(src: string | null | undefined, fallback: string) {
  if (!src) return fallback;
  if (src.startsWith("/")) return src;
  try {
    const url = new URL(src);
    if (url.protocol === "https:" && url.hostname === "source.hongfa.com") {
      return src;
    }
  } catch {
    return fallback;
  }
  return fallback;
}

type Props = {
  src?: string | null;
  alt: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
  fallbackSrc?: string;
};

/** Remote catalog art falls back to a local photo so a 404 image cannot break the page. */
export default function ProductPhoto({
  src,
  alt,
  sizes = "(max-width: 1024px) 100vw, 50vw",
  priority = false,
  className = "object-contain",
  fallbackSrc = DEFAULT_FALLBACK,
}: Props) {
  const resolved = allowedSrc(src, fallbackSrc);
  const [current, setCurrent] = useState(resolved);

  useEffect(() => {
    setCurrent(allowedSrc(src, fallbackSrc));
  }, [src, fallbackSrc]);

  return (
    <Image
      key={current}
      src={current}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority && current === resolved}
      className={className}
      onError={() => {
        setCurrent((prev) => (prev === fallbackSrc ? prev : fallbackSrc));
      }}
    />
  );
}
