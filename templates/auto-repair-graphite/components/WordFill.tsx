'use client';

import { useEffect, useRef } from 'react';

/**
 * Scroll word fill (ref 6): words go from dim to bone, one by one, as the
 * paragraph moves up the screen. Sets one CSS var (--p, 0→1); theme.css does
 * the rest. No JS / reduced motion → fully filled.
 */
export function WordFill({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const words = text.split(' ');

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 when the top enters at 85% of the viewport, 1 when the bottom reaches 55%
      const p = (vh * 0.85 - r.top) / (r.height + vh * 0.3);
      el.style.setProperty('--p', Math.min(1, Math.max(0, p)).toFixed(3));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    el.classList.add('is-live');
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <p
      ref={ref}
      aria-label={text}
      className="word-fill text-pretty text-[1.75rem] font-medium leading-[1.18] tracking-[-0.015em] sm:text-4xl lg:text-[3.4rem]"
      style={{ '--n': words.length } as React.CSSProperties}
    >
      {words.map((w, i) => (
        <span key={i} aria-hidden className="w" style={{ '--i': i } as React.CSSProperties}>
          {w}{' '}
        </span>
      ))}
    </p>
  );
}
