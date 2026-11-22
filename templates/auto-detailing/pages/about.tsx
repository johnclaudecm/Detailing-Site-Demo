import type { Metadata } from 'next';
import { PageHeader } from '@site-core/components/PageHeader';
import { SectionHeading } from '@site-core/components/SectionHeading';
import { site } from '../site-config';

export const metadata: Metadata = {
  title: 'About',
  description: `About ${site.name} — auto detailing and ceramic coating in ${site.area}, ${site.city}.`,
};

export default function AboutPage() {
  return (
    <main>
      <PageHeader
        title="About us"
        subtitle={`Family-owned auto detailing in ${site.area} since ${site.established}.`}
      />
      <section className="px-4 py-16">
        <div className="mx-auto max-w-3xl">
          <SectionHeading
            eyebrow="Our story"
            title="Gloss is in the details"
          />
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-slate-600">
            <p>
              {site.name} opened in {site.established} with one bay, a
              pressure washer and a simple rule: a fixed price, quoted before
              a drop of water touches the paint. Ten years later the rule has
              not changed.
            </p>
            <p>
              Our IDA-certified detailers work with professional-grade
              products — ceramic coatings, self-healing film and
              extraction gear that pulls winter salt out of carpet instead of
              covering it up.
            </p>
            <p>
              Toronto winters are hard on paint. We built this shop around
              that fact: salt recovery in the winter, post-winter resets in
              the spring, and coatings that make both easier.
            </p>
          </div>
          <dl className="mt-10 grid gap-5 sm:grid-cols-3">
            {[
              { stat: String(site.established), label: 'Serving the GTA since' },
              { stat: `${site.rating} ★`, label: `${site.reviewCount.toLocaleString('en-CA')} Google reviews` },
              { stat: 'IDA', label: 'Certified detailers' },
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
