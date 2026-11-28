'use client';

import { SectionHeading } from '@site-core/components/SectionHeading';
import { site } from '@/site-config';
import { PACKAGES, SIZES, bookPackage, money } from './packages';

/**
 * Package pricing table: rows are packages, the 3 columns are vehicle
 * sizes (mobile: stacked cards with size labels). Fixed prices, CAD + HST.
 * Every price is a button: tap it to book that package + size.
 */
export function PackageCards() {
  return (
    <section id="packages" className="scroll-mt-20 px-4 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Fixed prices"
          title="Packages & pricing"
          subtitle="Tap the price for your vehicle size to book it — the price is fixed before you book. No hourly rates, no surprise add-ons."
        />

        {/* Desktop table header */}
        <div className="mt-10 hidden gap-4 pb-2 md:grid md:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div />
          {SIZES.map((size) => (
            <div
              key={size.id}
              className="text-center text-xs font-bold uppercase tracking-wide text-slate-500"
            >
              {size.label}
            </div>
          ))}
        </div>

        <div className="mt-4 md:mt-0">
          {PACKAGES.map((pkg) => (
            <div
              key={pkg.name}
              className="grid gap-3 rounded-2xl border border-slate-200 bg-white p-5 md:grid-cols-[1.5fr_1fr_1fr_1fr] md:items-center md:gap-4 md:rounded-none md:border-0 md:border-t md:border-slate-200 md:p-4"
            >
              <div className="min-w-0">
                <h3 className="text-lg font-bold text-slate-900">
                  {pkg.name}
                  {pkg.deposit && (
                    <span className="ml-2 align-middle rounded-full bg-amber-100 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide text-amber-800">
                      20% deposit
                    </span>
                  )}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">
                  {pkg.blurb}
                </p>
              </div>
              {pkg.prices.map((price, i) => (
                <button
                  key={SIZES[i].id}
                  type="button"
                  onClick={() => bookPackage({ packageId: pkg.id, sizeIdx: i })}
                  aria-label={`Book ${pkg.name}, ${SIZES[i].label}, ${money(price)}`}
                  className="group flex items-center justify-between gap-2 rounded-xl border border-slate-200 px-4 py-2.5 transition hover:border-[var(--accent)] hover:bg-[var(--accent)]/5 md:flex-col md:justify-center md:gap-0.5 md:py-3"
                >
                  <span className="text-xs font-semibold uppercase tracking-wide text-slate-500 md:hidden">
                    {SIZES[i].label}
                  </span>
                  <span className="flex items-baseline gap-2 md:flex-col md:items-center md:gap-0">
                    <span className="text-lg font-bold text-slate-900">
                      {money(price)}
                    </span>
                    <span className="text-xs font-bold text-[var(--accent)]">
                      Book →
                    </span>
                  </span>
                </button>
              ))}
            </div>
          ))}
        </div>

        <div className="mt-6 flex flex-col gap-4 rounded-2xl bg-slate-50 p-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm leading-relaxed text-slate-600">
            All prices in CAD + HST. Ceramic coating and PPF bookings hold
            your slot with a <strong>20% deposit</strong>, applied to your
            final invoice.
          </p>
          <a
            href={'tel:' + site.phone.replace(/[^0-9+]/g, '')}
            className="shrink-0 rounded-lg bg-[var(--accent)] px-7 py-3.5 text-center font-bold text-white"
          >
            Not sure? Call {site.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
