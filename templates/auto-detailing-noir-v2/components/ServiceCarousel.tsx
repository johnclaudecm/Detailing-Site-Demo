'use client';

import { useEffect, useRef, useState } from 'react';
import { site } from '@/site-config';
import { ArrowIcon } from './ui';
import { ADDONS, PACKAGES, money } from './packages';

// Photos: site.media (gallery order: ceramic, interior, headlight, pet,
// winter, paint). Swap via `sitebuilder media`; labels stay stock.
const pkgFrom = (id: string) => 'From ' + money(PACKAGES.find((p) => p.id === id)!.prices[0]);
const addOn = (id: string) => money(ADDONS.find((a) => a.id === id)!.price) + ' add-on';

// Prices come from packages.ts, so cards can't drift from the price table.
const CARDS = [
  { label: 'Express detail', src: site.media.compareAfter, price: pkgFrom('express') },
  { label: 'Ceramic coating', slot: 0, price: pkgFrom('ceramic') },
  { label: 'Interior detail', slot: 1, price: pkgFrom('full') },
  { label: 'Headlight restoration', slot: 2, price: addOn('lights') },
  { label: 'Pet hair removal', slot: 3, price: addOn('pet') },
  { label: 'Salt & winter care', slot: 4, price: addOn('salt') },
  { label: 'Paint correction', slot: 5, price: 'With ceramic, ' + pkgFrom('ceramic').toLowerCase() },
];

/** SPEC #8: tall photo cards, caption bottom-left, teal round arrow; side arrows + dots. */
export function ServiceCarousel() {
  const track = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });
  const [active, setActive] = useState(0);
  const cardW = () => (track.current?.firstElementChild as HTMLElement | null)?.offsetWidth ?? 1;
  const scroll = (dir: number) =>
    track.current?.scrollBy({ left: dir * track.current.clientWidth * 0.8, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });

  // Disable an arrow when the track is at that end.
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const update = () => {
      setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 });
      setActive(Math.round(el.scrollLeft / (cardW() + 16)));
    };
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
        className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto motion-safe:scroll-smooth pb-2"
      >
        {CARDS.map((c) => (
          <a
            key={c.label}
            href="#packages"
            className="focus-inset group relative aspect-[3/4] w-[72%] shrink-0 snap-start overflow-hidden rounded-md border border-white/15 transition-colors duration-200 hover:border-[var(--accent)] sm:w-[44%] lg:w-[calc(25%-12px)]"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={'src' in c ? c.src : site.media.gallery[c.slot]}
              alt=""
              width={600}
              height={800}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover transition duration-700 motion-safe:group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 p-4">
              <span>
                <span className="font-display block text-sm text-white">{c.label}</span>
                <span className="mt-1.5 block text-sm font-semibold text-[var(--accent)]">{c.price}</span>
              </span>
              <span className="clip-hex grid h-9 w-10 shrink-0 place-items-center bg-[var(--accent)] text-black">
                <ArrowIcon className="transition-transform duration-200 group-hover:rotate-45" />
              </span>
            </div>
          </a>
        ))}
      </div>
      {[-1, 1].map((d) => (
        <button
          key={d}
          type="button"
          onClick={() => scroll(d)}
          disabled={d < 0 ? edge.start : edge.end}
          aria-label={d < 0 ? 'Previous services' : 'Next services'}
          className={`group absolute top-[calc(50%-1.5rem)] z-10 hidden -translate-y-1/2 transition disabled:opacity-0 sm:block ${d < 0 ? 'left-2' : 'right-2'}`}
        >
          {/* hex on the inner span: clip-path on the button would clip its focus ring */}
          <span className="clip-hex grid h-11 w-12 place-items-center bg-black/70 text-white transition-colors duration-200 group-hover:bg-[var(--accent)] group-hover:text-black">
            <ArrowIcon className={`h-4 w-4 ${d < 0 ? '-rotate-[135deg]' : 'rotate-45'}`} />
          </span>
        </button>
      ))}
      <div className="mt-4 flex justify-center">
        {CARDS.map((c, n) => (
          <button
            key={c.label}
            type="button"
            onClick={() => track.current?.scrollTo({ left: n * (cardW() + 16), behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })}
            aria-label={`Show ${c.label}`}
            aria-current={n === active ? 'true' : undefined}
            className="grid h-11 w-11 place-items-center"
          >
            <span className={`block h-1.5 rounded-full transition-all ${n === active ? 'w-5 bg-[var(--accent)]' : 'w-1.5 bg-white/30'}`} />
          </button>
        ))}
      </div>
    </div>
  );
}
