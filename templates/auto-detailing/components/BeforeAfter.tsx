'use client';

import { useState } from 'react';
import { site } from '../site-config';

/**
 * Before/after comparison slider. Same stock photo in both layers — the
 * "before" side is the identical frame with a CSS salt-haze filter, so the
 * halves always match (P4: `sitebuilder media` swaps in the lead's own
 * before/after pair when they have one). Range input keeps it
 * keyboard-accessible.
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
          Drag the slider — winter salt haze on the left, gloss restored on
          the right.
        </p>

        <div className="relative mt-8 aspect-[4/3] overflow-hidden rounded-2xl border border-white/10 sm:aspect-[16/10]">
          {/* Before layer (base): same photo, dulled + salt haze */}
          <div aria-hidden className="absolute inset-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={site.media.compare}
              alt=""
              className="h-full w-full object-cover [filter:saturate(0.35)_brightness(0.9)_contrast(0.82)]"
            />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_28%_65%,rgba(226,232,240,0.55),transparent_55%),linear-gradient(rgba(148,163,184,0.35),rgba(100,116,139,0.45))]" />
            <span className="absolute left-3 top-3 rounded-full bg-black/60 px-3 py-1 text-xs font-bold uppercase tracking-wide">
              Before · winter salt haze
            </span>
          </div>

          {/* After layer (clipped to the right of the handle): clean photo */}
          <div
            aria-hidden
            className="absolute inset-0"
            style={{ clipPath: `inset(0 0 0 ${position}%)` }}
          >
            <div className="h-full w-full">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={site.media.compare}
                alt=""
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-[linear-gradient(115deg,transparent_35%,rgba(255,255,255,0.16)_48%,transparent_56%)]" />
            </div>
            <span className="absolute right-3 top-3 rounded-full bg-white/15 px-3 py-1 text-xs font-bold uppercase tracking-wide backdrop-blur">
              After · gloss restored
            </span>
          </div>

          {/* Handle */}
          <div
            aria-hidden
            className="absolute inset-y-0 w-0.5 bg-white shadow-[0_0_12px_rgba(255,255,255,0.8)]"
            style={{ left: `${position}%` }}
          >
            <span className="absolute top-1/2 left-1/2 grid h-10 w-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-white bg-black/40 text-sm font-bold backdrop-blur">
              ⇄
            </span>
          </div>
        </div>

        <label className="mt-4 block">
          <span className="sr-only">Compare before and after</span>
          <input
            type="range"
            min={0}
            max={100}
            value={position}
            onChange={(e) => setPosition(Number(e.target.value))}
            className="w-full accent-[var(--accent)]"
          />
        </label>
        <p className="mt-2 text-center text-xs text-slate-400 sm:hidden">
          Drag to compare
        </p>
      </div>
    </section>
  );
}
