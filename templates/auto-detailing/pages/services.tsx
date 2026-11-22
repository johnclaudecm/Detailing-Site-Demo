import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHeader } from '@site-core/components/PageHeader';
import { SectionHeading } from '@site-core/components/SectionHeading';

export const metadata: Metadata = {
  title: 'Packages & prices',
  description:
    'Auto detailing packages with fixed prices in CAD + HST: express detail, full detail, ceramic coating, PPF and fixed-price add-ons in North York, Toronto.',
};

const SIZES = ['Coupe', 'Sedan / 2-Row SUV', '3-Row / Truck / Minivan'];

const PACKAGES = [
  {
    name: 'Express Detail',
    detail:
      'Hand wash, clay bar and sealant shine outside; vacuum and wipe-down inside. In and out in one morning.',
    prices: ['$129', '$159', '$189'],
  },
  {
    name: 'Full Detail',
    detail:
      'Deep interior shampoo and extraction, leather and trim conditioning, paint decontamination and a six-month sealant.',
    prices: ['$249', '$299', '$349'],
  },
  {
    name: 'Ceramic Coating',
    detail:
      'Paint correction plus a professional ceramic coating that shrugs off road salt and brine all winter. 20% deposit to book.',
    prices: ['$899', '$1,099', '$1,299'],
  },
  {
    name: 'Paint Protection Film',
    detail:
      'Self-healing PPF on the high-impact panels — bumper, hood, mirrors. 20% deposit to book.',
    prices: ['$1,199', '$1,399', '$1,599'],
  },
  {
    name: 'Winter salt recovery',
    detail:
      'November to April: road-salt removal from paint and trim, interior salt-stain extraction, undercarriage rinse and sealant top-up.',
    prices: ['$189', '$189', '$189'],
  },
];

const ADDONS = [
  { name: 'Pet hair removal', price: '$39' },
  { name: 'Engine bay detail', price: '$49' },
  { name: 'Headlight restoration', price: '$59' },
  { name: 'Salt stain extraction', price: '$49' },
];

export default function ServicesPage() {
  return (
    <main>
      <PageHeader
        title="Packages & prices"
        subtitle="Fixed prices by vehicle size — CAD + HST. What you see is what you pay."
      />
      <section className="px-4 py-16">
        <div className="mx-auto max-w-4xl">
          <SectionHeading
            eyebrow="What we do"
            title="Detailing packages"
            subtitle="Pick a package and your vehicle size — the price is fixed before you book."
          />
          <div className="mt-8 divide-y divide-slate-200">
            {PACKAGES.map((s) => (
              <article
                key={s.name}
                className="flex flex-col gap-2 py-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
              >
                <div>
                  <h3 className="text-lg font-bold text-slate-900">{s.name}</h3>
                  <p className="mt-1 max-w-2xl text-sm leading-relaxed text-slate-600">
                    {s.detail}
                  </p>
                  <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs font-semibold text-slate-500 sm:hidden">
                    {SIZES.map((size, i) => (
                      <span key={size}>
                        {size}: <span className="text-slate-900">{s.prices[i]}</span>
                      </span>
                    ))}
                  </p>
                </div>
                <div className="hidden shrink-0 gap-4 sm:flex">
                  {s.prices.map((price, i) => (
                    <span key={SIZES[i]} className="text-right">
                      <span className="block text-[10px] font-bold uppercase tracking-wide text-slate-400">
                        {SIZES[i]}
                      </span>
                      <span className="font-bold text-[var(--accent)]">
                        {price}
                      </span>
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>

          <h2 className="mt-10 text-xl font-bold text-slate-900">
            Fixed-price add-ons
          </h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {ADDONS.map((a) => (
              <div
                key={a.name}
                className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4"
              >
                <span className="font-semibold text-slate-900">{a.name}</span>
                <span className="font-bold text-[var(--accent)]">{a.price}</span>
              </div>
            ))}
          </div>

          <div className="mt-10 rounded-2xl bg-slate-900 p-6 text-white sm:p-8">
            <h2 className="text-2xl font-bold">See your price &amp; book</h2>
            <p className="mt-2 text-slate-300">
              Five quick steps — package, size, add-ons, time, contact. Your
              fixed price shows before you confirm, and no payment is taken
              today.
            </p>
            <Link
              href="/#book"
              className="mt-4 inline-block rounded-lg bg-[var(--accent)] px-7 py-3.5 font-bold"
            >
              See prices &amp; book
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
