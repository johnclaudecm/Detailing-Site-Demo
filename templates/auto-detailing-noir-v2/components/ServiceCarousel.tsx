'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { site } from '@/site-config';
import { ArrowIcon } from './ui';

// Slot order matches site.media.gallery[] (ceramic, interior, headlight, pet,
// winter, paint). Swap photos via `sitebuilder media`; labels stay stock.
const CARDS = [
  { label: 'Ceramic coating', slot: 0 },
  { label: 'Interior detail', slot: 1 },
  { label: 'Headlight restoration', slot: 2 },
  { label: 'Pet hair removal', slot: 3 },
  { label: 'Salt & winter care', slot: 4 },
  { label: 'Paint correction', slot: 5 },
];

/** Photo service cards on a CSS scroll-snap track with arrow buttons. */
export function ServiceCarousel() {
  const track = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });
  const scroll = (dir: number) =>
    track.current?.scrollBy({ left: dir * track.current.clientWidth * 0.8, behavior: 'smooth' });

  // Disable an arrow when the track is at that end.
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const update = () =>
      setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 });
    update();
    el.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      el.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <div className="relative">
      <div
        ref={track}
        role="region"
        aria-label="Services — scroll sideways for more"
        tabIndex={0}
        className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-2"
      >
        {CARDS.map((c) => (
          <Link
            key={c.label}
            href="/services"
            className="group relative aspect-[3/4] w-[72%] shrink-0 snap-start overflow-hidden rounded-xl border border-white/10 sm:w-[44%] lg:w-[calc(25%-12px)]"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={site.media.gallery[c.slot]}
              alt={c.label}
              width={600}
              height={800}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/5 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 p-4">
              <span className="font-display text-xs text-white sm:text-sm">{c.label}</span>
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[var(--accent)] text-black transition group-hover:rotate-45">
                <ArrowIcon />
              </span>
            </div>
          </Link>
        ))}
      </div>
      <div className="mt-5 flex justify-center gap-3">
        {[-1, 1].map((d) => (
          <button
            key={d}
            type="button"
            onClick={() => scroll(d)}
            disabled={d < 0 ? edge.start : edge.end}
            aria-label={d < 0 ? 'Previous services' : 'Next services'}
            className="grid h-11 w-11 place-items-center rounded-full border border-white/20 text-white transition hover:border-[var(--accent)] hover:text-[var(--accent)] disabled:cursor-default disabled:opacity-30 disabled:hover:border-white/20 disabled:hover:text-white"
          >
            <ArrowIcon className={`h-4 w-4 ${d < 0 ? '-rotate-[135deg]' : 'rotate-45'}`} />
          </button>
        ))}
      </div>
    </div>
  );
}
