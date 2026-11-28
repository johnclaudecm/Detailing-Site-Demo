'use client';

import { useEffect, useRef } from 'react';

/**
 * Background hero video. Starts only after hydration and only when the
 * visitor hasn't asked for reduced motion or data-saving — otherwise the
 * poster stays up. preload="metadata" keeps the first paint light on phones.
 */
export function HeroVideo({ src, poster, className }: { src: string; poster: string; className: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (reduce || saveData) return;
    v.play().catch(() => {}); // autoplay blocked → poster stays, fine
  }, []);

  return (
    <video
      ref={ref}
      className={className}
      muted
      loop
      playsInline
      preload="metadata"
      poster={poster}
      src={src}
      aria-hidden
    />
  );
}
