import { SectionHeading } from '@site-core/components/SectionHeading';

const ADDONS = [
  {
    name: 'Pet hair removal',
    price: '$39',
    blurb:
      'Deep extraction for embedded dog and cat hair — seats, carpets and the cargo area.',
  },
  {
    name: 'Engine bay detail',
    price: '$49',
    blurb: 'Degrease and dress the engine bay. Safe for daily drivers and EV frunks.',
  },
  {
    name: 'Headlight restoration',
    price: '$59',
    blurb: 'Sanded, polished and UV-sealed so cloudy lenses see clearly again.',
  },
  {
    name: 'Salt stain extraction',
    price: '$49',
    blurb:
      'November to April: shampoo and extract road-salt stains from carpet and floor mats.',
  },
];

/** Fixed-price add-ons — bolted onto any package. */
export function AddOns() {
  return (
    <section id="addons" className="bg-slate-50 px-4 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Fixed-price add-ons"
          title="Make it yours"
          subtitle="Add any of these to any package — the price is on the board, no estimates needed."
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ADDONS.map((addon) => (
            <article
              key={addon.name}
              className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="font-bold text-slate-900">{addon.name}</h3>
                <span className="whitespace-nowrap text-lg font-bold text-[var(--accent)]">
                  {addon.price}
                </span>
              </div>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                {addon.blurb}
              </p>
            </article>
          ))}
        </div>
        <p className="mt-6 text-sm text-slate-500">
          All add-ons are fixed price in CAD + HST and can be added during
          booking or when you drop off.
        </p>
      </div>
    </section>
  );
}
