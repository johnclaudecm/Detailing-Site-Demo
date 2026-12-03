'use client';

import { useEffect, useRef } from 'react';

/**
 * Scroll word reveal (ref 10): first line sharp, second line's words go from
 * faded/blurred to sharp one by one as the block scrolls up. Sets one CSS var
 * (--p, 0→1); theme.css does the rest. No JS / reduced motion → fully shown.
 */
export function WordReveal({ first, second }: { first: string; second: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  const words = second.split(' ');

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 when the block's top enters at 90% of the viewport, 1 when it reaches 35%
      const p = Math.min(1, Math.max(0, (vh * 0.9 - r.top) / (vh * 0.55)));
      el.style.setProperty('--p', p.toFixed(3));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <h2
      ref={ref}
      aria-label={`${first} ${second}`}
      className="word-reveal font-display text-balance text-center text-[2.6rem] leading-[1.04] sm:text-6xl lg:text-[5.5rem]"
      style={{ '--n': words.length } as React.CSSProperties}
    >
      <span aria-hidden className="block">{first}</span>
      <span aria-hidden className="block italic text-[var(--accent)]">
        {words.map((w, i) => (
          <span key={i} className="w inline-block" style={{ '--i': i } as React.CSSProperties}>
            {w}&nbsp;
          </span>
        ))}
      </span>
    </h2>
  );
}
