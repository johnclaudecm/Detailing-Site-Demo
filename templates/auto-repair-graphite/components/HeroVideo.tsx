'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * Background hero video. Plays only after hydration, and only when the
 * visitor hasn't asked for reduced motion or data-saving — otherwise the
 * poster stays up. Square pause control (WCAG 2.2.2).
 */
export function HeroVideo({ src, poster }: { src: string; poster: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [allowed, setAllowed] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    setAllowed(!reduce && !saveData && !!src);
  }, [src]);

  useEffect(() => {
    const v = ref.current;
    if (!v || !allowed) return;
    if (paused) v.pause();
    else v.play().catch(() => {}); // autoplay blocked → poster stays, fine
  }, [allowed, paused]);

  return (
    <>
      <video
        ref={ref}
        className="hero-media absolute inset-0 -z-20 h-full w-full object-cover"
        muted
        loop
        playsInline
        preload="metadata"
        poster={poster}
        src={allowed ? src : undefined}
        aria-hidden
      />
      {allowed && (
        <button
          type="button"
          onClick={() => setPaused(!paused)}
          aria-pressed={paused}
          aria-label={paused ? 'Play background video' : 'Pause background video'}
          className="absolute bottom-6 right-4 z-10 grid h-11 w-11 place-items-center border border-white/25 bg-black/30 text-white backdrop-blur transition-colors hover:border-white/60 sm:right-6 md:right-[104px]"
        >
          {paused ? (
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden><path d="M8 5v14l11-7z" /></svg>
          ) : (
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden><rect x="6.5" y="5" width="3.5" height="14" /><rect x="14" y="5" width="3.5" height="14" /></svg>
          )}
        </button>
      )}
    </>
  );
}
