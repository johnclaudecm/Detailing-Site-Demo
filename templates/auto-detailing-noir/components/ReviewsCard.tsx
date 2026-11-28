'use client';

import { useEffect, useState } from 'react';
import { site } from '@/site-config';

/** Google rating + auto-rotating review quotes. Hidden quotes when none. */
export function ReviewsCard() {
  const reviews = site.reviews;
  const [i, setI] = useState(0);

  useEffect(() => {
    if (reviews.length < 2) return;
    const t = setInterval(() => setI((n) => (n + 1) % reviews.length), 6000);
    return () => clearInterval(t);
  }, [reviews.length]);

  const r = reviews[i];
  return (
    <div className="rounded-2xl border border-white/10 bg-[var(--noir-panel)] p-5 shadow-2xl">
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
        <p className="text-xs text-slate-400">
          {site.reviewCount.toLocaleString('en-CA')} reviews
        </p>
      </div>
      {r && (
        <figure className="mt-4 min-h-40 rounded-xl bg-white/[0.04] p-5" aria-live="polite">
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-[var(--accent)]/20 font-bold text-[var(--accent)]">
              {r.name[0]}
            </span>
            <figcaption>
              <span className="block font-bold text-white">{r.name}</span>
              <span className="block text-xs text-slate-400">{r.car}</span>
            </figcaption>
          </div>
          <p className="mt-2 text-amber-400" aria-hidden>★★★★★</p>
          <blockquote className="mt-1 text-sm leading-relaxed text-slate-200">“{r.text}”</blockquote>
        </figure>
      )}
      {reviews.length > 1 && (
        <div className="mt-4 flex justify-center gap-2">
          {reviews.map((_, n) => (
            <button
              key={n}
              type="button"
              onClick={() => setI(n)}
              aria-label={`Show review ${n + 1}`}
              className={`h-2 rounded-full transition-all ${n === i ? 'w-6 bg-[var(--accent)]' : 'w-2 bg-white/25'}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
