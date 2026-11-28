'use client';

import { useState } from 'react';
import { site } from '@/site-config';

/**
 * Before/after slider (this template's own copy): two photos of the same
 * framing, invisible full-area range input → drag/tap anywhere + arrow keys.
 */
export function BeforeAfter() {
  const [position, setPosition] = useState(50);
  if (!site.media.compareBefore || !site.media.compareAfter) return null;

  return (
    <div className="relative aspect-[4/3] select-none lg:aspect-[16/10] overflow-hidden rounded-md border border-[var(--accent)]/40">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={site.media.compareBefore}
        alt="Before: car covered in winter road salt"
        draggable={false}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <span className="absolute left-3 top-3 rounded-full bg-black/70 px-3 py-1 text-xs font-bold uppercase tracking-widest text-white">
        Before
      </span>
      <div className="absolute inset-0" style={{ clipPath: `inset(0 0 0 ${position}%)` }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={site.media.compareAfter}
          alt="After: same car detailed to a gloss finish"
          draggable={false}
          className="h-full w-full object-cover"
        />
        <span className="absolute right-3 top-3 rounded-full bg-[var(--accent)] px-3 py-1 text-xs font-bold uppercase tracking-widest text-black">
          After
        </span>
      </div>
      <input
        type="range"
        min={0}
        max={100}
        value={position}
        onChange={(e) => setPosition(Number(e.target.value))}
        aria-label="Compare before and after"
        className="peer absolute inset-0 z-10 h-full w-full cursor-ew-resize appearance-none bg-transparent opacity-0"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 w-0.5 bg-[var(--accent)]"
        style={{ left: `${position}%` }}
      >
        <span className="absolute left-1/2 top-1/2 clip-hex grid h-11 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center bg-[var(--accent)] text-base font-bold text-black">
          ⇄
        </span>
      </div>
      <div aria-hidden className="pointer-events-none absolute inset-0 rounded-md ring-[var(--accent)] peer-focus-visible:ring-4" />
    </div>
  );
}
