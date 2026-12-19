"use client";

import { useState } from "react";

type Props = {
  src?: string | null;
  alt: string;
  className?: string;
};

function isUsableSrc(src?: string | null): src is string {
  return (
    !!src &&
    (src.startsWith("https://") ||
      src.startsWith("http://") ||
      src.startsWith("/"))
  );
}

/** Remote SKF media. A failed or non-URL image hides itself instead of breaking the page. */
export default function SkfRemoteImage({ src, alt, className }: Props) {
  const [failed, setFailed] = useState(false);
  if (!isUsableSrc(src) || failed) return null;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      className={className}
      onError={() => setFailed(true)}
    />
  );
}
