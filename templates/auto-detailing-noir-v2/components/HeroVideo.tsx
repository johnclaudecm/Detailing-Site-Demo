'use client';

import { useEffect, useRef, useState } from 'react';
import { setMotionPaused, useMotionPaused } from './motion';

/**
 * Background hero video. Starts only after hydration and only when the
 * visitor hasn't asked for reduced motion or data-saving — otherwise the
 * poster stays up. preload="metadata" keeps the first paint light on phones.
 * The 44px button is the page-wide motion switch (see motion.tsx).
 */
export function HeroVideo({ src, poster, className }: { src: string; poster: string; className: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const paused = useMotionPaused();
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    setAllowed(!reduce && !saveData);
  }, []);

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
        className={className}
        muted
        loop
        playsInline
        preload="metadata"
        poster={poster}
        src={src}
        aria-hidden
      />
      <button
        type="button"
        onClick={() => setMotionPaused(!paused)}
        aria-pressed={paused}
        aria-label={paused ? 'Play background motion' : 'Pause background motion'}
        className="absolute bottom-16 right-4 z-10 grid h-11 w-11 place-items-center rounded-full border border-white/25 bg-black/60 text-white backdrop-blur hover:border-[var(--accent)]"
      >
        {paused ? (
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden><path d="M8 5v14l11-7z" /></svg>
        ) : (
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden><rect x="6" y="5" width="4" height="14" /><rect x="14" y="5" width="4" height="14" /></svg>
        )}
      </button>
    </>
  );
}
