import { CtaButton, SectionTitle } from './ui';
import { Reveal } from './Reveal';

const SIZES = ['Coupe', 'Sedan / 2-row SUV', '3-row / Truck / Van'];

const PACKAGES: { name: string; blurb: string; prices: [string, string, string]; deposit?: boolean; popular?: boolean }[] = [
  {
    name: 'Express Detail',
    blurb: 'Hand wash, clay bar and sealant outside; vacuum and wipe-down inside. In and out in one morning.',
    prices: ['$129', '$159', '$189'],
  },
  {
    name: 'Full Detail',
    blurb: 'Deep interior shampoo and extraction, leather and trim conditioning, paint decontamination and a six-month sealant.',
    prices: ['$249', '$299', '$349'],
    popular: true,
  },
  {
    name: 'Ceramic Coating',
    blurb: 'Single-stage correction plus a professional ceramic coating — gloss and protection that shrugs off road salt.',
    prices: ['$899', '$1,099', '$1,299'],
    deposit: true,
  },
  {
    name: 'Paint Protection Film',
    blurb: 'Self-healing film on the high-impact panels — bumper, hood, mirrors. Clear, glossy, invisible.',
    prices: ['$1,199', '$1,399', '$1,599'],
    deposit: true,
  },
];

/** Fixed-price packages as dark cards; price per vehicle size. */
export function Pricing() {
  return (
    <section id="packages" className="relative overflow-hidden bg-black px-4 py-20 sm:py-28">
      <div className="noir-glow absolute inset-0 -z-0 opacity-60" />
      <div className="relative mx-auto max-w-7xl">
        <SectionTitle
          eyebrow="Fixed prices"
          accentWords="Packages"
          title="& pricing"
          subtitle="Pick a package and your vehicle size — the price is fixed before you book. No hourly meters, no surprise add-ons."
        />
        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {PACKAGES.map((p, n) => (
            <Reveal key={p.name} delay={n * 90}>
              <article
                className={`relative flex h-full flex-col rounded-2xl border p-6 transition hover:-translate-y-1 ${
                  p.popular
                    ? 'border-[var(--accent)] bg-[var(--accent)]/[0.07] shadow-[0_0_40px_rgba(45,212,191,0.15)]'
                    : 'border-white/10 bg-[var(--noir-panel)]'
                }`}
              >
                {p.popular && (
                  <span className="absolute -top-3 left-6 rounded-full bg-[var(--accent)] px-3 py-1 text-[10px] font-extrabold uppercase tracking-widest text-black">
                    Most popular
                  </span>
                )}
                <h3 className="font-display text-base text-white">{p.name}</h3>
                {p.deposit && (
                  <span className="mt-2 w-fit rounded-full bg-amber-400/15 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-amber-300">
                    20% deposit
                  </span>
                )}
                <p className="mt-3 text-sm leading-relaxed text-slate-400">{p.blurb}</p>
                <dl className="mt-auto space-y-2 border-t border-white/10 pt-5">
                  {p.prices.map((price, i) => (
                    <div key={SIZES[i]} className="flex items-baseline justify-between gap-3">
                      <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">{SIZES[i]}</dt>
                      <dd className="text-lg font-extrabold text-white">{price}</dd>
                    </div>
                  ))}
                </dl>
              </article>
            </Reveal>
          ))}
        </div>
        <div className="mt-8 flex flex-col gap-5 rounded-2xl border border-white/10 bg-white/[0.03] p-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm leading-relaxed text-slate-400">
            All prices in CAD + HST. Add-ons from $39 — pet hair, engine bay, headlights, salt stains.
            Coating and PPF hold your slot with a <strong className="text-white">20% deposit</strong>,
            applied to your final invoice.
          </p>
          <CtaButton href="#book">Book your detail</CtaButton>
        </div>
      </div>
    </section>
  );
}
