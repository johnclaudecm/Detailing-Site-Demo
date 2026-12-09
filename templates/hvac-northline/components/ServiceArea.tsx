'use client';

import { useState } from 'react';
import { site } from '@/site-config';
import { BOOK, tel } from './ui';

// ponytail: demo map data for Columbus (drive minutes, pin x/y, ZIPs). A lead in another
// city keeps working — chips fall back to its neighbourhoods without minutes and the map
// hides unknown pins — but its map/ZIP table needs re-entering here per city.
const AREAS: Record<string, { min: number; x: number; y: number; zips: string[] }> = {
  'Grandview Heights': { min: 6, x: 232, y: 206, zips: ['43212'] },
  'Upper Arlington': { min: 11, x: 120, y: 196, zips: ['43221', '43220'] },
  'Victorian Village': { min: 9, x: 302, y: 282, zips: ['43215'] },
  'Short North': { min: 12, x: 338, y: 244, zips: ['43201'] },
  Clintonville: { min: 15, x: 334, y: 150, zips: ['43202', '43214'] },
  'German Village': { min: 18, x: 352, y: 330, zips: ['43206'] },
  Hilliard: { min: 19, x: 72, y: 262, zips: ['43026'] },
  Dublin: { min: 21, x: 118, y: 104, zips: ['43016', '43017'] },
  Worthington: { min: 22, x: 352, y: 62, zips: ['43085'] },
  Bexley: { min: 23, x: 470, y: 296, zips: ['43209'] },
};
const DEPOT = { x: 252, y: 250 };

type Result = { ok: boolean; text: string } | null;

export function ServiceArea() {
  const [pick, setPick] = useState<string | null>(null);
  const [result, setResult] = useState<Result>(null);
  const names = site.neighbourhoods;

  const check = (zip: string) => {
    const z = zip.trim();
    if (!/^\d{5}$/.test(z)) return setResult({ ok: false, text: 'Enter a 5-digit ZIP code.' });
    const hit = names.find((n) => AREAS[n]?.zips.includes(z));
    if (hit) {
      setPick(hit);
      return setResult({ ok: true, text: `Yes — ${hit} is about ${AREAS[hit].min} minutes from our depot. Same-day visits most days.` });
    }
    setPick(null);
    if (z.startsWith('43')) return setResult({ ok: true, text: `We most likely cover ${z}. Call ${site.phone} and we’ll confirm in a minute.` });
    setResult({ ok: false, text: `${z} is outside our usual area. Call ${site.phone} anyway — we’ll point you to someone good.` });
  };

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.25fr] lg:items-center lg:gap-14">
      <div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            check(String(new FormData(e.currentTarget).get('zip') || ''));
          }}
          className="flex rounded-full border border-[var(--line)] bg-white p-1.5 shadow-[0_10px_30px_-20px_rgba(16,22,47,.4)] focus-within:border-[var(--cobalt)]"
        >
          <label htmlFor="zip" className="sr-only">Your ZIP code</label>
          <input id="zip" name="zip" inputMode="numeric" autoComplete="postal-code" maxLength={5} placeholder="Your ZIP code" className="w-0 min-w-0 flex-1 bg-transparent px-4 mono text-lg tracking-[0.08em] text-[var(--ink)] placeholder:text-[var(--muted)]/70 focus:outline-none" />
          <button type="submit" className="min-h-12 cursor-pointer rounded-full bg-[var(--ink)] px-6 font-semibold text-[var(--cream)] transition-colors duration-200 hover:bg-[var(--cobalt)]">Check</button>
        </form>
        <p role="status" className={`mt-3 min-h-12 text-[15px] leading-snug ${result ? (result.ok ? 'text-[var(--cobalt)]' : 'text-[var(--accent-text)]') : 'text-[var(--muted)]'}`}>
          {result ? (
            <>
              {result.text}{' '}
              {result.ok && <a href={BOOK} className="font-semibold underline underline-offset-4">Book a visit</a>}
              {!result.ok && <a href={tel} className="font-semibold underline underline-offset-4">Call us</a>}
            </>
          ) : (
            'Try 43221 or 43202'
          )}
        </p>
        <ul className="mt-6 flex flex-wrap gap-2" aria-label="Neighborhoods we serve">
          {names.map((n) => (
            <li key={n}>
              <button
                type="button"
                onClick={() => setPick(pick === n ? null : n)}
                aria-pressed={pick === n}
                className={`inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border px-4 text-[15px] transition-colors duration-200 ${pick === n ? 'border-[var(--cobalt)] bg-[var(--cobalt)] text-white' : 'border-[var(--line)] bg-white/50 hover:border-[var(--ink)]/40'}`}
              >
                {n}
                {AREAS[n] && <span className={`mono text-xs ${pick === n ? 'text-white/75' : 'text-[var(--muted)]'}`}>{AREAS[n].min} min</span>}
              </button>
            </li>
          ))}
        </ul>
      </div>

      <figure className="relative overflow-hidden rounded-[28px] border border-[var(--line)] bg-[#E9E4D8]">
        <svg viewBox="0 0 560 400" className="block h-auto w-full" role="img" aria-label={`Map of our service area around ${site.city}, with drive times from our depot.`}>
          <defs>
            <pattern id="grid" width="28" height="28" patternUnits="userSpaceOnUse">
              <path d="M28 0H0V28" fill="none" stroke="#000" strokeOpacity="0.05" />
            </pattern>
          </defs>
          <rect width="560" height="400" fill="url(#grid)" />
          {/* rivers */}
          <path d="M40 0 C120 90 170 180 230 250 S300 340 330 400" fill="none" stroke="#A9C1E6" strokeWidth="16" strokeLinecap="round" />
          <path d="M300 0 C290 80 320 150 300 210 S250 250 238 262" fill="none" stroke="#A9C1E6" strokeWidth="10" strokeLinecap="round" />
          {/* outer belt + highways */}
          <ellipse cx="270" cy="210" rx="250" ry="178" fill="none" stroke="#fff" strokeWidth="6" />
          <path d="M0 300 C160 290 380 306 560 296" fill="none" stroke="#fff" strokeWidth="7" />
          <path d="M470 0 L300 300 L210 400" fill="none" stroke="#fff" strokeWidth="7" />
          <path d="M210 0 C220 120 210 200 214 400" fill="none" stroke="#fff" strokeWidth="5" />
          {/* drive-time rings */}
          {[[92, '10 MIN'], [182, '20 MIN']].map(([r, t]) => (
            <g key={t}>
              <circle cx={DEPOT.x} cy={DEPOT.y} r={r} fill="none" stroke="var(--cobalt)" strokeOpacity="0.35" strokeDasharray="4 6" />
              <text x={DEPOT.x + 6} y={DEPOT.y - (r as number) - 6} className="map-ring">{t}</text>
            </g>
          ))}
          {pick && AREAS[pick] && (
            <path key={pick} d={`M${DEPOT.x} ${DEPOT.y} L${AREAS[pick].x} ${AREAS[pick].y}`} pathLength={1} className="map-route" stroke="var(--accent)" strokeWidth="3.5" strokeLinecap="round" />
          )}
          {names.filter((n) => AREAS[n]).map((n) => {
            const a = AREAS[n];
            const on = pick === n;
            return (
              <g key={n} className="cursor-pointer" onClick={() => setPick(on ? null : n)}>
                <circle cx={a.x} cy={a.y} r={on ? 9 : 6} fill={on ? 'var(--accent)' : 'var(--ink)'} stroke="#E9E4D8" strokeWidth="3" />
                <text x={a.x + 12} y={a.y + 1} className={`map-label ${on ? 'is-on' : ''}`}>{n}</text>
                <text x={a.x + 12} y={a.y + 16} className="map-min">{a.min} min</text>
              </g>
            );
          })}
          <rect x={DEPOT.x - 11} y={DEPOT.y - 11} width="22" height="22" rx="5" fill="var(--cobalt)" stroke="#E9E4D8" strokeWidth="3" />
        </svg>
        <figcaption className="mono-label absolute bottom-4 left-5 text-[10px] text-[var(--muted)]">
          <span aria-hidden className="mr-2 inline-block h-2.5 w-2.5 rounded-[3px] bg-[var(--cobalt)] align-[-1px]" />
          Drive time from our depot
        </figcaption>
      </figure>
    </div>
  );
}
