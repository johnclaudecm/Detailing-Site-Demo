'use client';

import { useEffect, useState } from 'react';
import { site } from '@/site-config';

/**
 * Google rating + rotating review quotes. Rotation pauses while hovered or
 * focused and never runs under reduced motion (WCAG 2.2.2); the dots are the
 * manual control. No aria-live, so screen readers aren't re-interrupted.
 */
export function ReviewsCard() {
  const reviews = site.reviews;
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (reviews.length < 2 || paused) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setInterval(() => setI((n) => (n + 1) % reviews.length), 7000);
    return () => clearInterval(t);
  }, [reviews.length, paused]);

  const r = reviews[i];
  return (
    <div
      className="rounded-2xl border border-white/10 bg-[var(--noir-panel)] p-5 shadow-2xl"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="rounded-xl bg-white/[0.04] p-5 text-center">
        <p className="text-lg font-bold text-white">
          <span className="text-[#4285F4]">G</span>
          <span className="text-[#EA4335]">o</span>
          <span className="text-[#FBBC05]">o</span>
          <span className="text-[#4285F4]">g</span>
          <span className="text-[#34A853]">l</span>
          <span className="text-[#EA4335]">e</span> Reviews
        </p>
        <p className="mt-1 text-2xl font-extrabold text-white">
          {site.rating.toFixed(1)}{' '}
          <span className="text-xl text-amber-400" aria-hidden>★★★★★</span>
        </p>
        <p className="text-xs text-slate-300">
          {site.reviewCount.toLocaleString('en-CA')} reviews
        </p>
      </div>
      {r && (
        <figure className="mt-4 min-h-40 rounded-xl bg-white/[0.04] p-5">
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-[var(--accent)]/20 font-bold text-[var(--accent)]">
              {r.name[0]}
            </span>
            <figcaption>
              <span className="block font-bold text-white">{r.name}</span>
              <span className="block text-xs text-slate-300">{r.service ? `${r.service} · ${r.car}` : r.car}</span>
            </figcaption>
          </div>
          <p className="mt-2 flex items-center justify-between">
            <span className="text-amber-400" aria-hidden>★★★★★</span>
            {r.date && <span className="text-xs text-slate-300">{r.date}</span>}
          </p>
          <blockquote className="mt-1 text-sm leading-relaxed text-slate-200">“{r.text}”</blockquote>
        </figure>
      )}
      {reviews.length > 1 && (
        <div className="mt-2 flex justify-center">
          {reviews.map((_, n) => (
            // 44px tap target around a small visual dot
            <button
              key={n}
              type="button"
              onClick={() => setI(n)}
              aria-label={`Show review ${n + 1} of ${reviews.length}`}
              aria-current={n === i ? 'true' : undefined}
              className="grid h-11 w-9 place-items-center"
            >
              <span className={`block h-2 rounded-full transition-all ${n === i ? 'w-6 bg-[var(--accent)]' : 'w-2 bg-white/30'}`} />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
