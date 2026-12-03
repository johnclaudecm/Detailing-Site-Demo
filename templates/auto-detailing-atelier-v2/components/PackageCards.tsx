'use client';

import { BOOK_EVENT, SERVICES, startPrice, type BookDetail } from './packages';
import { Arrow, imgOf } from './ui';

/** Big rounded photo cards, 2-up: pill tag, one line, "From $", round arrow (ref 2). */
export function PackageCards() {
  const book = (serviceId: string) =>
    window.dispatchEvent(new CustomEvent<BookDetail>(BOOK_EVENT, { detail: { serviceId } }));

  return (
    <ul className="grid gap-3 sm:gap-4 md:grid-cols-2">
      {SERVICES.map((s) => {
        const price = startPrice(s).replace(/^from/, 'From');
        return (
          <li key={s.id}>
            <a
              href="#book"
              onClick={() => book(s.id)}
              aria-label={`Book ${s.name}, ${price} + HST`}
              className={`on-dark group relative flex min-h-[19rem] flex-col justify-between overflow-hidden rounded-2xl bg-[var(--ink)] p-5 text-white sm:aspect-[16/12] sm:min-h-0 sm:p-7 ${s.featured ? 'ring-2 ring-[var(--accent)] ring-offset-4 ring-offset-[var(--cream)]' : ''}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={imgOf(s)}
                alt=""
                loading="lazy"
                decoding="async"
                className="photo-grade absolute inset-0 h-full w-full object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(.22,1,.36,1)] motion-safe:group-hover:scale-[1.04]"
              />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/15" />
              <span className={`relative self-start rounded-full px-3 py-1 text-[13px] ring-1 backdrop-blur ${s.featured ? 'bg-[var(--accent)] font-medium ring-white/40' : 'bg-black/60 ring-white/25'}`}>{s.tag}</span>
              <div className="relative">
                <h3 className="font-display text-3xl leading-tight sm:text-4xl">{s.name}</h3>
                <p className="mt-2 line-clamp-2 max-w-md text-[15px] leading-relaxed text-white/85 sm:line-clamp-none">{s.line}</p>
                <div className="mt-5 flex items-center justify-between gap-4">
                  <p className="text-sm tabular-nums">
                    {price} <span className="text-white/70">+ HST</span>
                  </p>
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-white text-[var(--ink)] transition-colors duration-300 group-hover:bg-[var(--accent)] group-hover:text-white">
                    <Arrow />
                  </span>
                </div>
              </div>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
