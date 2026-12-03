'use client';

import { useState } from 'react';
import { site } from '@/site-config';

/**
 * Review slider (ref 7): racing-green card over a full-bleed photo, big
 * quote, `01 | 03` counter, author line, square prev/next. Hidden when the
 * lead has no reviews (populate clears the demo ones).
 */
export function Reviews() {
  const [i, setI] = useState(0);
  const list = site.reviews;
  if (list.length === 0) return null;
  const r = list[i];
  const pad = (n: number) => String(n).padStart(2, '0');
  const go = (d: number) => setI((x) => (x + d + list.length) % list.length);

  return (
    <section aria-roledescription="carousel" aria-label="Client reviews" className="on-dark relative overflow-hidden px-4 py-16 sm:px-8 sm:py-28">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={site.media.compareAfter} alt="" loading="lazy" decoding="async" className="photo-grade absolute inset-0 h-full w-full object-cover" />
      <div aria-hidden className="absolute inset-0 bg-black/20" />
      {site.reviewCount > 0 && (
        <p className="relative mx-auto mb-4 max-w-3xl text-sm text-white [text-shadow:0_1px_8px_rgba(0,0,0,.6)]">
          <span aria-hidden className="tracking-[0.12em] text-[#e9c46a]">★★★★★</span>{' '}
          {site.rating.toFixed(1)} from {site.reviewCount.toLocaleString('en-CA')} Google reviews
        </p>
      )}
      <div className="relative mx-auto max-w-3xl rounded-sm bg-[var(--accent)] px-6 py-10 text-white shadow-2xl sm:px-14 sm:py-14">
        <div className="flex items-start justify-between">
          <span aria-hidden className="font-display text-6xl leading-none text-white/50">“</span>
          <p aria-hidden className="text-sm tabular-nums text-white/70">
            {pad(i + 1)} <span className="px-1">|</span> {pad(list.length)}
          </p>
        </div>
        {/* every quote shares one grid cell, so the card is as tall as the longest — no magic min-height */}
        <div role="group" aria-roledescription="slide" aria-label={`${i + 1} of ${list.length}`} aria-live="polite" className="mt-2 grid">
          {list.map((x, j) => (
            <blockquote
              key={j === i ? `on-${j}` : `off-${j}`}
              aria-hidden={j !== i}
              className={`font-display [grid-area:1/1] text-[1.65rem] leading-snug sm:text-4xl ${j === i ? 'hero-line' : 'invisible'}`}
            >
              {x.text}
            </blockquote>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap items-end justify-between gap-6">
          <p className="text-sm">
            <span className="block tracking-[0.12em] text-[#e9c46a]" aria-label="5 out of 5 stars">★★★★★</span>
            <span className="mt-2 block font-medium">— {r.name}</span>
            <span className="block text-white/70">{[r.car, r.service, r.date].filter(Boolean).join(' · ')}</span>
          </p>
          {list.length > 1 && (
            <div className="flex gap-2">
              {[
                { d: -1, label: 'Previous review', path: 'M19 12H5M11 6l-6 6 6 6' },
                { d: 1, label: 'Next review', path: 'M5 12h14M13 6l6 6-6 6' },
              ].map((b) => (
                <button
                  key={b.d}
                  type="button"
                  onClick={() => go(b.d)}
                  aria-label={b.label}
                  className="grid h-12 w-12 place-items-center border border-white/35 transition-colors hover:bg-white hover:text-[var(--accent)]"
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
                    <path d={b.path} strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
