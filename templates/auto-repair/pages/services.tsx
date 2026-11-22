import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHeader } from '@site-core/components/PageHeader';
import { SectionHeading } from '@site-core/components/SectionHeading';

export const metadata: Metadata = {
  title: 'Services & prices',
  description:
    'Auto repair services with starting prices in CAD + HST: oil changes, brakes, tires, diagnostics and Ontario safety inspections.',
};

const SERVICES = [
  { name: 'Oil change', price: 'from $64.99', detail: 'Full synthetic or conventional, filter, fluid top-up and a 21-point inspection with every visit.' },
  { name: 'Brake service', price: 'from $149.99', detail: 'Free brake inspection, then pads, rotors or calipers only when they need it. Grinding or squealing? Bring it in.' },
  { name: 'Tires', price: 'from $89.99', detail: 'Mounting, balancing, puncture repair and seasonal changeover. Winter storage available — no garage space needed.' },
  { name: 'Winter tire changeover', price: 'from $79.99', detail: 'November to April: changeover, mounting and balancing, with free rotation next season.' },
  { name: 'Diagnostics', price: 'from $110.00', detail: 'Check-engine lights, no-starts, electrical faults. Cost credited toward the repair if you proceed the same week.' },
  { name: 'Ontario safety inspection', price: '$139.99', detail: 'Full Safety Standards Certificate for used vehicles, with a clear pass/fail list — no runaround.' },
  { name: 'Batteries & electrical', price: 'from $79.99', detail: 'Free battery and alternator testing, plus replacement for starting and charging problems.' },
  { name: 'Suspension & steering', price: 'from $129.99', detail: 'Shocks, struts, control arms, wheel bearings — the clunks and pulls diagnosed properly.' },
  { name: 'Cooling system', price: 'from $119.99', detail: 'Radiators, water pumps, thermostats and hose repairs before an overheat strands you.' },
];

export default function ServicesPage() {
  return (
    <main>
      <PageHeader
        title="Services"
        subtitle="Every service below starts at the listed price — CAD + HST."
      />
      <section className="px-4 py-16">
        <div className="mx-auto max-w-4xl">
          <SectionHeading
            eyebrow="What we do"
            title="Full-service auto repair"
            subtitle="Approved quote before any work begins, on every job."
          />
          <div className="mt-8 divide-y divide-slate-200">
            {SERVICES.map((s) => (
              <article key={s.name} className="flex flex-col gap-1 py-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                <div>
                  <h3 className="text-lg font-bold text-slate-900">{s.name}</h3>
                  <p className="mt-1 max-w-2xl text-sm leading-relaxed text-slate-600">
                    {s.detail}
                  </p>
                </div>
                <span className="shrink-0 font-bold text-[var(--accent)]">
                  {s.price} <span className="text-xs font-semibold text-slate-500">+ HST</span>
                </span>
              </article>
            ))}
          </div>
          <div className="mt-10 rounded-2xl bg-slate-900 p-6 text-white sm:p-8">
            <h2 className="text-2xl font-bold">Book online & save $10</h2>
            <p className="mt-2 text-slate-300">
              Four quick steps — service, vehicle, time, contact. No payment
              today.
            </p>
            <Link
              href="/#book"
              className="mt-4 inline-block rounded-lg bg-[var(--accent)] px-7 py-3.5 font-bold"
            >
              See your price & book
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
