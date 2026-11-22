import Link from 'next/link';
import { SectionHeading } from '@site-core/components/SectionHeading';

type Service = {
  name: string;
  description: string;
  price: string;
};

const SERVICES: Service[] = [
  {
    name: 'Oil change',
    description: 'Full synthetic or conventional, filter, fluid top-up, 21-point check.',
    price: 'from $64.99',
  },
  {
    name: 'Brake service',
    description: 'Pads, rotors, calipers — inspected free, replaced when needed.',
    price: 'from $149.99',
  },
  {
    name: 'Tires',
    description: 'Seasonal changeover, mounting, balancing, puncture repair.',
    price: 'from $89.99',
  },
  {
    name: 'Diagnostics',
    description: 'Check-engine lights, electrical faults, no-start issues.',
    price: 'from $110.00',
  },
  {
    name: 'Ontario safety inspection',
    description: 'Full safety standard certificate for used vehicles.',
    price: '$139.99',
  },
  {
    name: 'Batteries & electrical',
    description: 'Battery testing and replacement, alternators, starters.',
    price: 'from $79.99',
  },
];

/** Services grid with starting prices (CAD + HST). */
export function ServiceCards({ ctaHref = '/#book' }: { ctaHref?: string }) {
  return (
    <section id="services" className="px-4 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="What we fix"
          title="Services & starting prices"
          subtitle="All prices in CAD plus HST. You approve the final quote before any work begins."
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <article
              key={service.name}
              className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="text-lg font-bold text-slate-900">
                  {service.name}
                </h3>
                <span className="whitespace-nowrap text-sm font-bold text-[var(--accent)]">
                  {service.price}
                </span>
              </div>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                {service.description}
              </p>
              <Link
                href={ctaHref}
                className="mt-4 text-sm font-bold text-[var(--accent)] hover:underline"
              >
                Book this →
              </Link>
            </article>
          ))}
        </div>
        <p className="mt-6 text-sm text-slate-500">
          Prices are starting points — final pricing depends on your vehicle.
          Book online and take $10 off your first visit.
        </p>
      </div>
    </section>
  );
}
