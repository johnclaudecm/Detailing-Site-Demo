'use client';

import { useState } from 'react';
import { site } from '@/site-config';

/**
 * Before/after comparison slider: two photos of the same framing
 * (`site.media.compareBefore` / `compareAfter`). An invisible range input
 * covers the whole photo, so drag/tap anywhere moves the handle and the
 * arrow keys still work.
 */
export function BeforeAfter() {
  const [position, setPosition] = useState(50);

  return (
    <section className="bg-slate-900 px-4 py-16 text-white sm:py-20">
      <div className="mx-auto max-w-4xl">
        <p className="text-xs font-bold uppercase tracking-widest text-teal-300">
          The difference
        </p>
        <h2 className="mt-2 text-3xl font-bold sm:text-4xl">
          Before &amp; after
        </h2>
        <p className="mt-3 max-w-2xl text-base text-slate-300 sm:text-lg">
          Drag across the photo — winter salt on the left, gloss restored on
          the right.
        </p>

        <div className="relative mt-8 aspect-[4/3] select-none overflow-hidden rounded-2xl border border-white/10">
          {/* Before layer (base) */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={site.media.compareBefore}
            alt="Before: car covered in winter road salt"
            draggable={false}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <span className="absolute left-3 top-3 rounded-full bg-black/60 px-3 py-1 text-xs font-bold uppercase tracking-wide">
            Before
          </span>

          {/* After layer, clipped to the right of the handle */}
          <div
            className="absolute inset-0"
            style={{ clipPath: `inset(0 0 0 ${position}%)` }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={site.media.compareAfter}
              alt="After: same car detailed to a gloss finish"
              draggable={false}
              className="h-full w-full object-cover"
            />
            <span className="absolute right-3 top-3 rounded-full bg-white/15 px-3 py-1 text-xs font-bold uppercase tracking-wide backdrop-blur">
              After
            </span>
          </div>

          {/* Invisible full-area range input: drag, tap and keyboard */}
          <input
            type="range"
            min={0}
            max={100}
            value={position}
            onChange={(e) => setPosition(Number(e.target.value))}
            aria-label="Compare before and after"
            className="peer absolute inset-0 z-10 h-full w-full cursor-ew-resize appearance-none bg-transparent opacity-0"
          />

          {/* Handle (visual only) */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 w-0.5 bg-white shadow-[0_0_12px_rgba(255,255,255,0.8)]"
            style={{ left: `${position}%` }}
          >
            <span className="absolute top-1/2 left-1/2 grid h-11 w-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-white bg-black/50 text-base font-bold backdrop-blur">
              ⇄
            </span>
          </div>
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 rounded-2xl ring-[var(--accent)] peer-focus-visible:ring-4"
          />
        </div>
        <p className="mt-3 text-center text-xs text-slate-400">
          Drag the handle to compare
        </p>
      </div>
    </section>
  );
}
