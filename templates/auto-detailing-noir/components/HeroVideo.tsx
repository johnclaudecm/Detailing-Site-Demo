'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * Background hero video. Starts only after hydration and only when the
 * visitor hasn't asked for reduced motion or data-saving — otherwise the
 * poster stays up. preload="metadata" keeps the first paint light on phones.
 */
export function HeroVideo({ src, poster, className }: { src: string; poster: string; className: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (reduce || saveData) return;
    v.play().then(() => setPlaying(true)).catch(() => {}); // autoplay blocked → poster stays, fine
  }, []);

  // One switch for all page motion (WCAG 2.2.2): video + ribbons + marquee.
  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    const next = !playing;
    if (next) v.play().catch(() => {});
    else v.pause();
    document.documentElement.classList.toggle('motion-paused', !next);
    setPlaying(next);
  };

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
      onClick={toggle}
      aria-pressed={!playing}
      aria-label={playing ? 'Pause background motion' : 'Play background motion'}
      className="absolute bottom-4 right-4 z-10 grid h-11 w-11 place-items-center rounded-full border border-white/25 bg-black/60 text-white backdrop-blur hover:border-[var(--accent)]"
    >
      {playing ? (
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden><rect x="6" y="5" width="4" height="14" /><rect x="14" y="5" width="4" height="14" /></svg>
      ) : (
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden><path d="M8 5v14l11-7z" /></svg>
      )}
    </button>
    </>
  );
}
