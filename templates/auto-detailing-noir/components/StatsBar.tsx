'use client';

import { useEffect, useRef, useState } from 'react';
import { site } from '@/site-config';

type Stat = { value: number; decimals?: number; suffix?: string; prefix?: string; label: string };

/** Counts 0 → value once the bar scrolls into view (instant if reduced motion). */
function Counter({ value, decimals = 0, prefix = '', suffix = '', run }: Stat & { run: boolean }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!run) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return setN(value);
    const start = performance.now();
    const ms = 1400;
    let raf = 0;
    const tick = (t: number) => {
      // first rAF stamp can predate `start` → clamp, or the stat reads "-0"
      const p = Math.min(1, Math.max(0, (t - start) / ms));
      setN(value * (1 - Math.pow(1 - p, 3))); // ease-out
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [run, value]);
  const shown = decimals ? n.toFixed(decimals) : Math.round(n).toLocaleString('en-CA');
  return (
    <span>
      {prefix}
      {shown}
      {suffix}
    </span>
  );
}

/** Proof strip right under the hero: rating, reviews, years, fixed prices. */
export function StatsBar() {
  const ref = useRef<HTMLDivElement>(null);
  const [run, setRun] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setRun(true), io.disconnect()), {
      threshold: 0.4,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const years = new Date().getFullYear() - site.established;
  const stats: Stat[] = [
    ...(site.rating > 0 ? [{ value: site.rating, decimals: 1, suffix: '★', label: 'Google rating' }] : []),
    ...(site.reviewCount > 0 ? [{ value: site.reviewCount, label: 'Google reviews' }] : []),
    ...(years > 0 ? [{ value: years, suffix: '+', label: `Years in ${site.area}` }] : []),
    { value: 0, prefix: '$', label: 'Surprise fees' },
  ];

  return (
    <div ref={ref} className="relative border-y border-white/10 bg-[var(--noir-panel)]">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--accent)] to-transparent" />
      <dl className="mx-auto grid max-w-7xl grid-cols-2 lg:grid-cols-4">
        {stats.map((s, i) => (
          <div
            key={s.label}
            className={`px-4 py-7 text-center sm:py-9 ${i % 2 ? 'border-l border-white/10' : ''} ${
              i > 1 ? 'border-t border-white/10 lg:border-t-0' : ''
            } ${i === 2 ? 'lg:border-l' : ''}`}
          >
            <dd className="font-display text-3xl text-[var(--accent)] sm:text-4xl">
              <Counter {...s} run={run} />
            </dd>
            <dt className="mt-2 text-xs font-bold uppercase tracking-[0.2em] text-slate-300">{s.label}</dt>
          </div>
        ))}
      </dl>
    </div>
  );
}
