import Link from 'next/link';
import { SectionHeading } from '@site-core/components/SectionHeading';

const SIZES = ['Coupe', 'Sedan / 2-Row SUV', '3-Row / Truck / Minivan'];

type Pkg = {
  name: string;
  blurb: string;
  prices: [string, string, string];
  deposit?: boolean;
};

const PACKAGES: Pkg[] = [
  {
    name: 'Express Detail',
    blurb:
      'Hand wash, clay bar and sealant shine outside; vacuum and wipe-down inside. In and out in one morning.',
    prices: ['$129', '$159', '$189'],
  },
  {
    name: 'Full Detail',
    blurb:
      'Deep interior shampoo and extraction, leather and trim conditioning, paint decontamination and a six-month sealant.',
    prices: ['$249', '$299', '$349'],
  },
  {
    name: 'Ceramic Coating',
    blurb:
      'Paint correction plus a professional ceramic coating. Cured protection that shrugs off Toronto road salt and brine all winter.',
    prices: ['$899', '$1,099', '$1,299'],
    deposit: true,
  },
  {
    name: 'Paint Protection Film',
    blurb:
      'Self-healing PPF on the high-impact panels — bumper, hood, mirrors. Clear, glossy, invisible.',
    prices: ['$1,199', '$1,399', '$1,599'],
    deposit: true,
  },
];

/**
 * Package pricing table: rows are packages, the 3 columns are vehicle
 * sizes (mobile: stacked cards with size labels). Fixed prices, CAD + HST.
 */
export function PackageCards({ ctaHref = '/#book' }: { ctaHref?: string }) {
  return (
    <section id="packages" className="px-4 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Fixed prices"
          title="Packages & pricing"
          subtitle="Pick your package and your vehicle size — the price is fixed before you book. No hourly rates, no surprise add-ons."
        />

        {/* Desktop table header */}
        <div className="mt-10 hidden gap-4 pb-2 md:grid md:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div />
          {SIZES.map((size) => (
            <div
              key={size}
              className="text-center text-xs font-bold uppercase tracking-wide text-slate-500"
            >
              {size}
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
                <div
                  key={SIZES[i]}
                  className="flex items-baseline justify-between gap-2 md:block md:min-w-0 md:text-center"
                >
                  <span className="text-xs font-semibold uppercase tracking-wide text-slate-500 md:hidden">
                    {SIZES[i]}
                  </span>
                  <span className="text-lg font-bold text-slate-900">
                    {price}
                  </span>
                </div>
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
          <Link
            href={ctaHref}
            className="shrink-0 rounded-lg bg-[var(--accent)] px-7 py-3.5 text-center font-bold text-white"
          >
            Book your detail
          </Link>
        </div>
      </div>
    </section>
  );
}
