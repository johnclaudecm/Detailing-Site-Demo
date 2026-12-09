'use client';

import { useState } from 'react';
import { site } from '@/site-config';
import { SERVICES } from './services';
import { Arrow, pad } from './ui';

/**
 * Services in the "route" layout (ref 2): numbered list on the left that highlights
 * one at a time, dark route panel on the right. Motion is user-triggered only: picking
 * a service re-draws the depot → home route and swaps the photo.
 */
export function ServiceRoute() {
  const [i, setI] = useState(0);
  const s = SERVICES[i];
  const photo = site.media.gallery[s.img];

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_1.15fr] lg:gap-14">
      {/* phones: pill switcher (ref 1 bottom bar) */}
      <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 lg:hidden" role="tablist" aria-label="Services">
        {SERVICES.map((x, k) => (
          <button
            key={x.id}
            role="tab"
            aria-selected={k === i}
            aria-controls="svc-panel"
            onClick={() => setI(k)}
            className={`min-h-11 shrink-0 cursor-pointer rounded-full border px-4 text-[15px] font-medium transition-colors duration-200 ${k === i ? 'border-[var(--ink)] bg-[var(--ink)] text-[var(--cream)]' : 'border-[var(--line)] bg-white/60'}`}
          >
            {x.name}
          </button>
        ))}
      </div>

      {/* desktop: numbered list */}
      <ol className="hidden border-t-2 border-[var(--accent)] lg:block" role="tablist" aria-label="Services" aria-orientation="vertical">
        {SERVICES.map((x, k) => (
          <li key={x.id} className="border-b border-[var(--line)]">
            <button
              role="tab"
              aria-selected={k === i}
              aria-controls="svc-panel"
              onClick={() => setI(k)}
              className="group grid w-full cursor-pointer grid-cols-[3.5rem_1fr] items-baseline py-5 text-left"
            >
              <span className={`mono text-[13px] tabular-nums ${k === i ? 'text-[var(--accent-text)]' : 'text-[var(--muted)]'}`}>{pad(k + 1)}</span>
              <span>
                <span className={`display block text-[2rem] transition-colors duration-200 ${k === i ? 'text-[var(--ink)]' : 'text-[var(--ink)]/40 group-hover:text-[var(--ink)]/70'}`}>{x.name}</span>
                {k === i && <span className="mt-2 block max-w-md leading-relaxed text-[var(--muted)]">{x.short}</span>}
              </span>
            </button>
          </li>
        ))}
      </ol>

      <div id="svc-panel" role="tabpanel" aria-live="polite">
        <div className="route-panel relative isolate overflow-hidden rounded-[28px] bg-[var(--ink)] p-5 text-white sm:p-6">
          <div className="flex items-center justify-between mono text-[11px] uppercase tracking-[0.14em] text-white/60">
            <span>Service <span className="text-white">{pad(i + 1)}</span> / {pad(SERVICES.length)}</span>
            <span>Depot → <span className="text-white">your home</span></span>
          </div>

          <svg key={s.id} viewBox="0 0 560 300" className="mt-4 block w-full" aria-hidden>
            {[[40, 30, 70, 60], [150, 20, 90, 80], [300, 70, 70, 50], [430, 20, 90, 90], [60, 150, 80, 70], [270, 170, 80, 70], [400, 190, 110, 60]].map(([x, y, w, h]) => (
              <rect key={`${x}${y}`} x={x} y={y} width={w} height={h} rx="10" fill="#fff" opacity="0.05" />
            ))}
            <path d="M70 250 V190 H180 V110 H330 V60 H420 V150 H480" fill="none" stroke="#fff" strokeOpacity="0.12" strokeWidth="10" strokeLinejoin="round" />
            <path d="M70 250 V190 H180 V110 H330 V60 H420 V150 H480" pathLength={1} className="route-line" fill="none" stroke="var(--accent)" strokeWidth="5" strokeLinejoin="round" strokeLinecap="round" />
            <rect x="60" y="240" width="20" height="20" rx="5" fill="#fff" />
            <text x="88" y="276" className="route-text">DEPOT · W 5TH AVE</text>
            <circle cx="480" cy="150" r="20" fill="var(--accent)" className="route-home" />
            <path d="M471 153 l9 -8 9 8 v8 h-18z" fill="var(--ink)" className="route-home" />
            <text x="440" y="196" className="route-text">YOUR HOME</text>
          </svg>

          <div className="mt-2 grid items-end gap-5 sm:grid-cols-[1fr_1.1fr]">
            <div>
              <p className="display text-[clamp(3rem,8vw,4.75rem)] leading-none">{s.stat}</p>
              <p className="mono-label mt-2 text-white/65">{s.statLabel}</p>
            </div>
            {photo && (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={photo + s.id} src={photo} alt="" loading="lazy" decoding="async" className="route-photo aspect-[4/3] w-full rounded-2xl border-2 border-white/90 object-cover" />
            )}
          </div>
          <span aria-hidden className="absolute bottom-0 left-0 h-1 bg-[var(--accent)] transition-[width] duration-500" style={{ width: `${((i + 1) / SERVICES.length) * 100}%` }} />
        </div>

        <div className="mt-6 lg:hidden">
          <p className="display text-3xl">{s.name}</p>
          <p className="mt-2 leading-relaxed text-[var(--muted)]">{s.short}</p>
        </div>
        <a href={`/services#${s.id}`} className="mt-5 inline-flex min-h-11 items-center gap-2 font-semibold text-[var(--cobalt)] underline-offset-4 hover:underline">
          What’s included in {s.name.toLowerCase()} <Arrow />
        </a>
      </div>
    </div>
  );
}
