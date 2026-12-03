import { site } from '@/site-config';

/**
 * Row of monochrome photo tiles; on hover the colour returns and a slash
 * caption slides up (ref 5). Touch screens (no hover) show captions always.
 */
export function Tiles() {
  const g = site.media.gallery;
  const tiles = [
    { word: 'Prepare', note: 'Wash, decon & clay', src: g[2] },
    { word: 'Correct', note: 'Machine polishing', src: g[5] },
    { word: 'Protect', note: 'Coating & film', src: g[0] },
    { word: 'Restore', note: 'Interiors & leather', src: g[1] },
  ].filter((t) => t.src);

  return (
    <ul className="grid grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-4">
      {tiles.map((t) => (
        <li key={t.word} className="tile group relative aspect-[3/4] overflow-hidden rounded-xl bg-[var(--ink)]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={t.src} alt={`${t.word}: ${t.note}`} loading="lazy" decoding="async" className="h-full w-full object-cover" />
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
          <div className="tile-cap absolute inset-x-0 bottom-0 p-4 text-white sm:p-5">
            <p className="text-[13px] font-semibold uppercase tracking-[0.2em]">/ {t.word}</p>
            <p className="mt-1 text-sm text-white/80">{t.note}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
