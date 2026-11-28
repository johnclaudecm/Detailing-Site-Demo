'use client';

import { useEffect, useState } from 'react';
import { useMotionPaused } from './motion';

/**
 * SPEC #13: stacked photos crossfading (opacity .75s) every 4 s (John's call).
 * Stops under reduced motion or the page-wide motion switch.
 */
export function RotatingGallery({ photos, alt, className = '' }: { photos: string[]; alt: string; className?: string }) {
  const [i, setI] = useState(0);
  const paused = useMotionPaused();

  useEffect(() => {
    if (photos.length < 2 || paused) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setInterval(() => setI((n) => (n + 1) % photos.length), 4000);
    return () => clearInterval(t);
  }, [photos.length, paused]);

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {photos.map((src, n) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={src}
          src={src}
          alt={n === 0 ? alt : ''}
          aria-hidden={n !== 0 || undefined}
          width={600}
          height={800}
          loading="lazy"
          decoding="async"
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[750ms] ease-in-out ${n === i ? 'opacity-100' : 'opacity-0'}`}
        />
      ))}
    </div>
  );
}
