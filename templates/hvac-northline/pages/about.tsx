import type { Metadata } from 'next';
import { site } from '@/site-config';
import { PageHeader } from '../components/PageHeader';
import { BOOK, Button } from '../components/ui';

export const metadata: Metadata = {
  title: 'About',
  description: `About ${site.name} — heating and cooling in ${site.area} since ${site.established}.`,
};

export default function AboutPage() {
  return (
    <main>
      <PageHeader eyebrow="About" title={<>Columbus homes, <span className="text-[var(--cobalt)]">since {site.established}.</span></>} />
      <section className="px-5 py-20 sm:px-6 sm:py-28">
        <div className="mx-auto grid max-w-[1400px] gap-14 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <div className="max-w-2xl space-y-6 text-lg leading-relaxed text-[var(--muted)]">
              <p>
                {site.name} started in {site.established} with one van and a simple promise: answer the phone, show up
                in the window you were given, and tell people the price before the work starts.
              </p>
              <p>
                We still work that way. Our technicians are trained on furnaces, central air, heat pumps and the
                hot-water and steam boilers you find in older {site.city} homes. Every van carries the common parts, so
                most repairs are done on the first visit.
              </p>
              <p>
                Most of our customers live within twenty minutes of the shop — {site.neighbourhoods.slice(0, 4).join(', ')} —
                and a lot of them have been with us for years.
              </p>
            </div>
            <dl className="mt-12 grid grid-cols-3 gap-3">
              {[
                ['Since', String(site.established)],
                ['Line', '24/7'],
                ['Warranty', '10 yr'],
              ].map(([k, v]) => (
                <div key={k} className="rounded-3xl bg-white p-5">
                  <dt className="mono-label text-[var(--muted)]">{k}</dt>
                  <dd className="display mt-2 text-3xl sm:text-5xl">{v}</dd>
                </div>
              ))}
            </dl>
            <Button href={BOOK} className="mt-10">{site.ctaOnline}</Button>
          </div>
          {site.owner.name && (
            <figure>
              {site.owner.photo && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={site.owner.photo} alt={`${site.owner.name}, ${site.owner.role}`} loading="lazy" className="aspect-[4/5] w-full rounded-[28px] object-cover" />
              )}
              <blockquote className="mt-8 text-2xl leading-snug">“{site.owner.quote}”</blockquote>
              <figcaption className="mono-label mt-4 text-[var(--muted)]">— {site.owner.name}, {site.owner.role}</figcaption>
            </figure>
          )}
        </div>
      </section>
    </main>
  );
}
