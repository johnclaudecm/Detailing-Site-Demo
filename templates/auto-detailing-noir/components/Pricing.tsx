'use client';

import { useState } from 'react';
import { CtaButton, SectionTitle } from './ui';
import { Reveal } from './Reveal';

const SIZES = ['Coupe', 'Sedan / SUV', 'Truck / Van'];
const SIZE_HINT = ['2-door cars', 'Sedans, hatchbacks, 2-row SUVs', '3-row SUVs, trucks, minivans'];

const PACKAGES: { name: string; blurb: string; time: string; prices: [number, number, number]; deposit?: boolean; popular?: boolean }[] = [
  {
    name: 'Express Detail',
    blurb: 'Hand wash, clay bar and sealant outside; vacuum and wipe-down inside.',
    time: 'About 2 hours',
    prices: [129, 159, 189],
  },
  {
    name: 'Full Detail',
    blurb: 'Deep interior shampoo and extraction, leather and trim conditioning, paint decontamination and a six-month sealant.',
    time: '3–5 hours',
    prices: [249, 299, 349],
    popular: true,
  },
  {
    name: 'Ceramic Coating',
    blurb: 'Single-stage correction plus a professional ceramic coating — gloss and protection that shrugs off road salt.',
    time: 'Drop-off, next day',
    prices: [899, 1099, 1299],
    deposit: true,
  },
  {
    name: 'Paint Protection Film',
    blurb: 'Self-healing film on the high-impact panels — bumper, hood, mirrors. Clear, glossy, invisible.',
    time: 'Drop-off, next day',
    prices: [1199, 1399, 1599],
    deposit: true,
  },
];

/** Fixed-price packages: one size switch → one big price per card. */
export function Pricing() {
  const [size, setSize] = useState(1);
  return (
    <section id="packages" className="relative scroll-mt-20 overflow-hidden bg-black px-4 py-20 sm:py-24">
      <div className="noir-glow absolute inset-0 opacity-60" />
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
            <div role="radiogroup" aria-label="Vehicle size" className="inline-flex rounded-full border border-white/15 bg-white/[0.04] p-1">
              {SIZES.map((s, i) => (
                <button
                  key={s}
                  type="button"
                  role="radio"
                  aria-checked={size === i}
                  onClick={() => setSize(i)}
                  className={`min-h-11 rounded-full px-4 text-xs font-bold uppercase tracking-wide transition sm:px-5 sm:text-sm ${
                    size === i ? 'bg-[var(--accent)] text-black' : 'text-slate-200 hover:text-white'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
            <p className="mt-2 text-sm text-slate-300 lg:text-right">{SIZE_HINT[size]}</p>
          </div>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {PACKAGES.map((p, n) => (
            <Reveal key={p.name} delay={n * 90} className="h-full">
              <article
                className={`relative flex h-full flex-col rounded-2xl border p-6 transition motion-safe:hover:-translate-y-1 ${
                  p.popular
                    ? 'border-[var(--accent)] bg-[var(--accent)]/[0.07] shadow-[0_0_40px_rgba(45,212,191,0.15)]'
                    : 'border-white/10 bg-[var(--noir-panel)]'
                }`}
              >
                {p.popular && (
                  <span className="absolute -top-3 left-6 rounded-full bg-[var(--accent)] px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-black">
                    Most popular
                  </span>
                )}
                <h3 className="font-display text-base text-white">{p.name}</h3>
                <p className="mt-1 text-sm font-semibold text-[var(--accent)]">{p.time}</p>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">{p.blurb}</p>
                <div className="mt-auto border-t border-white/10 pt-5">
                  <p className="text-sm text-slate-300">{SIZES[size]}</p>
                  <p className="font-display mt-1 text-4xl text-white">
                    ${p.prices[size].toLocaleString('en-CA')}
                  </p>
                  {p.deposit && (
                    <p className="mt-2 text-sm text-slate-300">20% deposit holds your slot</p>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        <div className="mt-8 flex flex-col gap-5 rounded-2xl border border-white/10 bg-white/[0.03] p-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm leading-relaxed text-slate-300">
            All prices in CAD + HST. Add-ons from $39 — pet hair, engine bay, headlights, salt stains.
            Coating and PPF deposits come off your final invoice.
          </p>
          <CtaButton href="#book">Lock in my price</CtaButton>
        </div>
      </div>
    </section>
  );
}
