'use client';

import { useEffect, useRef, useState } from 'react';
import { site } from '@/site-config';
import { Button } from './ui';

const STEPS = [
  {
    word: 'Inspect',
    text: 'Every car starts under inspection light. We measure the paint, show you what we find, and agree a fixed price before anything touches it.',
    src: site.media.compareBefore,
  },
  {
    word: 'Correct',
    text: 'Machine polishing in measured stages takes out swirls, haze and marring — removing only as much clear coat as the finish needs.',
    src: site.media.gallery[5],
  },
  {
    word: 'Protect',
    text: 'Coating or film goes on in a dust-controlled bay and cures indoors overnight. You leave with written aftercare and a registered warranty.',
    src: site.media.gallery[0],
  },
];

/**
 * Pinned 3-step process (ref 11). Desktop + motion OK: a 320vh track with a
 * sticky stage; scroll position picks the active step and the steps crossfade
 * (theme.css). Phones / reduced motion: the same markup as a plain list.
 */
export function Process() {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const p = -r.top / Math.max(1, r.height - window.innerHeight);
      setActive(Math.min(STEPS.length - 1, Math.max(0, Math.floor(p * STEPS.length))));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const total = String(STEPS.length).padStart(2, '0');

  return (
    <div ref={track} className="process-track relative">
      <div className="process-stage px-5 py-20 sm:px-8 lg:py-0">
        {/* blurred copy of the active photo behind the stage, very soft on cream */}
        {STEPS.map((s, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={s.word}
            src={s.src}
            alt=""
            aria-hidden
            className="process-bg pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover blur-2xl"
            style={{ opacity: i === active ? 0.16 : 0 }}
          />
        ))}
        <div className="relative mx-auto w-full max-w-6xl">
          <div className="process-steps">
            {STEPS.map((s, i) => (
              <article key={s.word} className={`process-step grid items-center gap-8 lg:grid-cols-[1fr_1fr] lg:gap-20 ${i === active ? 'is-active' : ''}`}>
                <div className="step-photo mx-auto aspect-[4/3] w-full max-w-md overflow-hidden rounded-xl bg-white sm:aspect-square p-2.5 shadow-[0_30px_60px_-20px_rgba(23,22,19,.35)] sm:p-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={s.src} alt={`${s.word} — step ${i + 1}`} loading="lazy" decoding="async" className="photo-grade h-full w-full object-cover" />
                </div>
                <div>
                  <p className="font-display text-3xl tabular-nums">
                    {String(i + 1).padStart(2, '0')} <span className="text-[var(--muted)]">/ {total}</span>
                  </p>
                  <h3 className="step-word font-display mt-4 text-6xl leading-none text-[var(--accent)] sm:text-8xl lg:text-[8.5rem]">{s.word}</h3>
                  <p className="mt-6 max-w-md text-base leading-relaxed text-[var(--muted)] sm:text-lg">{s.text}</p>
                  {/* stacked list (phones): one CTA after the last step; desktop crossfade shows it on every step */}
                  <div className={i < STEPS.length - 1 ? 'hidden lg:block' : ''}>
                    <Button href="#book" variant="outline" className="mt-8">Start with an inspection</Button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
