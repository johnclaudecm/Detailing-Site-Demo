'use client';

import { useRef, useState } from 'react';
import { site } from '@/site-config';
import { Arrow, Stars } from './ui';

/** Review carousel (ref 3): swipe / arrows / dots, scroll-snap, no autoplay. */
export function Reviews() {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [atEnd, setAtEnd] = useState(false);
  const n = site.reviews.length;

  const go = (k: number) => {
    const el = track.current;
    const card = el?.children[Math.max(0, Math.min(n - 1, k))] as HTMLElement | undefined;
    if (!el || !card) return;
    const smooth = !matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollTo({ left: card.offsetLeft - el.offsetLeft, behavior: smooth ? 'smooth' : 'auto' });
  };
  const onScroll = () => {
    const el = track.current;
    if (!el) return;
    const w = ((el.children[0] as HTMLElement)?.offsetWidth || 1) + 16;
    setActive(Math.round(el.scrollLeft / w));
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 4);
  };

  return (
    <div>
      <div
        ref={track}
        onScroll={onScroll}
        className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 pb-2 sm:-mx-6 sm:scroll-px-6 sm:px-6"
        aria-label="Customer reviews"
        tabIndex={0}
      >
        {site.reviews.map((r) => (
          <figure key={r.name} className="flex w-[86%] shrink-0 snap-start flex-col justify-between gap-8 rounded-3xl bg-white p-6 text-[var(--ink)] sm:w-[calc(50%-0.5rem)] sm:p-7 lg:w-[calc(33.333%-0.7rem)]">
            <div>
              <Stars className="text-[var(--accent)]" />
              <blockquote className="mt-4 text-pretty text-lg leading-relaxed">“{r.text}”</blockquote>
            </div>
            <figcaption className="flex items-end justify-between gap-4 border-t border-[var(--line)] pt-4">
              <span>
                <span className="block font-semibold">{r.name}</span>
                <span className="text-sm text-[var(--muted)]">{r.car}</span>
              </span>
              {r.service && (
                <span className="rounded-full bg-[var(--cobalt)]/10 px-3 py-1 text-xs font-medium text-[var(--cobalt)]">{r.service}</span>
              )}
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="mt-8 flex items-center justify-between gap-4">
        <div className="flex gap-1" aria-label="Choose review">
          {site.reviews.map((r, k) => (
            <button key={r.name} onClick={() => go(k)} aria-label={`Review ${k + 1} of ${n}`} aria-current={k === active || undefined} className="grid h-11 w-8 cursor-pointer place-items-center">
              <span className={`block h-2 rounded-full transition-all duration-300 ${k === active ? 'w-6 bg-white' : 'w-2 bg-white/40'}`} />
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <button onClick={() => go(active - 1)} disabled={active === 0} aria-label="Previous review" className="grid h-12 w-12 cursor-pointer place-items-center rounded-full border border-white/30 transition-colors duration-200 hover:bg-white hover:text-[var(--cobalt)] disabled:cursor-default disabled:opacity-35 disabled:hover:bg-transparent disabled:hover:text-white">
            <Arrow className="h-4 w-4 rotate-180" />
          </button>
          <button onClick={() => go(active + 1)} disabled={atEnd} aria-label="Next review" className="grid h-12 w-12 cursor-pointer place-items-center rounded-full border border-white/30 transition-colors duration-200 hover:bg-white hover:text-[var(--cobalt)] disabled:cursor-default disabled:opacity-35 disabled:hover:bg-transparent disabled:hover:text-white">
            <Arrow className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
