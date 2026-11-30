'use client';

import { useState } from 'react';
import { site } from '@/site-config';
import { CtaButton, SectionTitle } from './ui';
import { Reveal } from './Reveal';
import { BOOK_EVENT, PACKAGES, SIZES, money, type BookDetail } from './packages';

/** Fixed-price packages: one size switch → one big price per card. */
export function Pricing() {
  const [size, setSize] = useState(0); // entry size = hero "From $X" (critique r4 #1)
  const book = (packageId: string) => {
    window.dispatchEvent(new CustomEvent<BookDetail>(BOOK_EVENT, { detail: { packageId, sizeIdx: size } }));
    document.getElementById('book')?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
  };
  return (
    <section id="packages" className="relative scroll-mt-20 overflow-hidden bg-black px-4 py-20 sm:py-24">
      <div className="noir-glow absolute inset-0 opacity-60" />
      <div className="hex-bg hex-art absolute inset-y-0 right-0 w-1/2 opacity-40 [mask-image:linear-gradient(270deg,#000_10%,transparent)]" />
      <div className="relative mx-auto max-w-7xl">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionTitle
            eyebrow="Fixed prices"
            accentWords="Packages"
            title="& pricing"
            subtitle="Pick your vehicle — the price is fixed before you book. No hourly meters, no surprise add-ons."
          />
          {/* Size switch */}
          <div>
            <p id="size-label" className="mb-2 text-sm font-semibold text-slate-300 lg:text-right">Your vehicle:</p>
            <div role="group" aria-labelledby="size-label" className="inline-flex rounded-full border border-white/15 bg-white/[0.04] p-1">
              {SIZES.map((s, i) => (
                <button
                  key={s.id}
                  type="button"
                  aria-pressed={size === i}
                  onClick={() => setSize(i)}
                  className={`min-h-11 rounded-full px-4 text-[13px] font-bold uppercase tracking-wide transition sm:px-5 sm:text-sm ${
                    size === i ? 'bg-[var(--accent)] text-black' : 'text-slate-200 hover:text-white'
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
            <p className="mt-2 text-sm text-slate-200 lg:text-right">{SIZES[size].hint}</p>
          </div>
        </div>

        <div className="mt-10 grid gap-4 sm:mt-12 sm:gap-5 md:grid-cols-2 xl:grid-cols-4">
          {PACKAGES.map((p, n) => (
            <Reveal key={p.id} delay={n * 90} className="h-full">
              <article
                className={`relative flex h-full flex-col rounded-md border bg-[var(--noir-card)] p-5 transition-colors sm:p-6 duration-200 ${
                  p.popular ? 'border-[var(--accent)]' : 'border-white/15 hover:border-[var(--accent)]'
                }`}
              >
                {p.popular && (
                  <span className="absolute -top-3 left-6 inline-flex items-center gap-1.5 rounded-full bg-[var(--accent)] py-1 pl-1 pr-3 text-xs font-extrabold uppercase tracking-wider text-black">
                    <span className="clip-hex block h-4 w-[18px] bg-black/80" aria-hidden />
                    Most popular
                  </span>
                )}
                <h3 className="font-display text-base text-white xl:min-h-12">{p.name}</h3>
                <p className="mt-1 text-sm font-semibold text-[var(--accent)]">{p.time}</p>
                {/* r7 #5: warranty cue where the money is (template copy; per-lead policy may differ) */}
                {p.deposit && <p className="mt-1 text-sm text-slate-200">Maker’s warranty, registered in your name</p>}
                {/* phones: 2 lines of what's included (r6 #8; r3 #8 had hidden it to shorten the cards) */}
                <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-slate-200 sm:line-clamp-none">{p.blurb}</p>
                <div className="mt-4 border-t border-white/10 pt-4 sm:mt-auto sm:pt-5">
                  <p className="text-sm text-slate-200">{SIZES[size].label}</p>
                  <p className="font-display mt-1 text-3xl text-white sm:text-4xl">
                    {money(p.prices[size])}
                  </p>
                  {/* every card gets this line so the price rows line up */}
                  <p className="mt-2 text-sm text-slate-200">
                    {p.deposit ? '20% deposit, refundable 48 h ahead' : 'Paid at pickup'}
                  </p>
                  <div className="mt-4 sm:mt-5 [&>button]:w-full">
                    <CtaButton onClick={() => book(p.id)} variant={p.popular ? 'solid' : 'dark'}>
                      Book {p.name}
                    </CtaButton>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        {/* r5 #5 trust row under the prices; rating dropped here (r7 #6: hero, stats + reviews card carry it) */}
        <p className="mt-6 flex flex-wrap justify-center gap-x-4 gap-y-1 text-sm font-semibold text-slate-200">
          {site.established > 0 && (<>
            <span>{new Date().getFullYear() - site.established}+ years in {site.area}</span>
            <span aria-hidden className="text-white/30">|</span>
          </>)}
          <span>Indoor studio</span>
          <span aria-hidden className="text-white/30">|</span>
          <span>Price fixed before we start</span>
        </p>
        {site.reviews[0] && (
          <figure className="mx-auto mt-10 max-w-2xl text-center">
            <blockquote className="text-base leading-relaxed text-white sm:text-lg">“{site.reviews[0].text}”</blockquote>
            <figcaption className="mt-2 text-sm text-slate-300">
              <span className="text-amber-400" aria-hidden>★★★★★</span> {site.reviews[0].name} · {site.reviews[0].car}
            </figcaption>
          </figure>
        )}
        <div className="glass-panel mt-8 flex flex-col gap-5 rounded-md border border-white/10 p-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm leading-relaxed text-slate-200">
            All prices in CAD + HST. Add-ons from $39 — pet hair, engine bay, headlights, salt stains.
          </p>
          <CtaButton href="#book">{site.ctaOnline}</CtaButton>
        </div>
      </div>
    </section>
  );
}
