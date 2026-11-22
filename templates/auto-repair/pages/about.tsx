import type { Metadata } from 'next';
import { PageHeader } from '@site-core/components/PageHeader';
import { SectionHeading } from '@site-core/components/SectionHeading';
import { site } from '../site-config';

export const metadata: Metadata = {
  title: 'About',
  description: `About ${site.name} — licensed 310S auto repair in ${site.area}, ${site.city}.`,
};

export default function AboutPage() {
  return (
    <main>
      <PageHeader
        title="About us"
        subtitle={`Family-owned auto repair in ${site.area} since ${site.established}.`}
      />
      <section className="px-4 py-16">
        <div className="mx-auto max-w-3xl">
          <SectionHeading
            eyebrow="Our story"
            title="Built on straight answers"
          />
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-slate-600">
            <p>
              {site.name} opened in {site.established} with one bay, one lift
              and a simple rule: explain the work, quote the price, then get
              your approval. Fifteen years later the rule has not changed.
            </p>
            <p>
              Our team of licensed 310S technicians services most makes and
              models — from daily commuters to weekend toys. We keep our bays
              on modern diagnostic equipment, so a check-engine light takes
              minutes to trace instead of hours of guessing.
            </p>
            <p>
              We are part of the {site.area} community. When you call, you get
              a person who knows your car by name, not a call centre.
            </p>
          </div>
          <dl className="mt-10 grid gap-5 sm:grid-cols-3">
            {[
              { stat: String(site.established), label: 'Serving the GTA since' },
              { stat: '24 mo', label: 'Warranty on parts & labour' },
              { stat: `${site.rating} ★`, label: `${site.reviewCount.toLocaleString('en-CA')} Google reviews` },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-slate-200 bg-slate-50 p-6 text-center"
              >
                <dt className="text-3xl font-bold text-[var(--accent)]">
                  {item.stat}
                </dt>
                <dd className="mt-1 text-sm text-slate-600">{item.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </main>
  );
}
