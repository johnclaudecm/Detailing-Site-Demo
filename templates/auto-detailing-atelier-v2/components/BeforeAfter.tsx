'use client';

import { useState } from 'react';
import { site } from '@/site-config';

/**
 * Before/after slider: two photos of the same framing (John's BMW pair),
 * invisible full-area range input → drag/tap anywhere + arrow keys.
 */
export function BeforeAfter() {
  const [position, setPosition] = useState(50);
  if (!site.media.compareBefore || !site.media.compareAfter) return null;
  const tag = 'absolute top-4 rounded-full px-3 py-1 text-[13px] font-medium uppercase tracking-[0.16em]';

  return (
    <div className="relative aspect-[4/3] select-none overflow-hidden rounded-2xl bg-[var(--ink)] lg:aspect-[16/9]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={site.media.compareBefore} alt="Before: car covered in winter road salt" draggable={false} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
      <span className={`${tag} left-4 bg-white/90 text-[var(--ink)]`}>Before</span>
      <div className="absolute inset-0" style={{ clipPath: `inset(0 0 0 ${position}%)` }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={site.media.compareAfter} alt="After: same car detailed to a deep gloss" draggable={false} loading="lazy" className="h-full w-full object-cover" />
        <span className={`${tag} right-4 bg-[var(--accent)] text-white`}>After</span>
      </div>
      <input
        type="range"
        min={0}
        max={100}
        value={position}
        onChange={(e) => setPosition(Number(e.target.value))}
        aria-label="Compare before and after"
        aria-valuetext={`${100 - position}% before, ${position}% after`}
        className="peer absolute inset-0 z-10 h-full w-full cursor-ew-resize appearance-none bg-transparent opacity-0"
      />
      <div aria-hidden className="pointer-events-none absolute inset-y-0 w-px bg-white" style={{ left: `${position}%` }}>
        <span className="absolute left-1/2 top-1/2 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-[var(--ink)] shadow-lg">
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6">
            <path d="M9 6l-6 6 6 6M15 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </div>
      <div aria-hidden className="pointer-events-none absolute inset-0 rounded-2xl ring-inset ring-[var(--cream)] peer-focus-visible:ring-4" />
      {/* inset cream ring: an outer ring is clipped by overflow-hidden, and the input itself is invisible */}
    </div>
  );
}
