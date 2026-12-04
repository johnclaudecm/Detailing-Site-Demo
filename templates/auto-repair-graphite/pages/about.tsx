import type { Metadata } from 'next';
import { site } from '@/site-config';
import { PageHeader } from '../components/PageHeader';
import { Reveal } from '../components/Reveal';
import { Button, Label } from '../components/ui';

export const metadata: Metadata = {
  title: 'About',
  description: `About ${site.name} — family-owned auto repair in ${site.area} since ${site.established}.`,
};

export default function AboutPage() {
  return (
    <main>
      <PageHeader eyebrow="About" title={<>Same family, same street, <span className="text-[var(--accent)]">since {site.established}.</span></>} />
      <section className="px-4 py-20 sm:px-6 sm:py-28">
        <div className="mx-auto grid max-w-[1400px] gap-14 lg:grid-cols-[1.3fr_1fr]">
          <Reveal>
            <div className="max-w-2xl space-y-6 text-lg leading-relaxed text-[var(--muted)]">
              <p>
                {site.name} opened in {site.established} with two bays and one rule: show the customer the problem
                before you fix it. Six bays later, that rule hasn’t changed.
              </p>
              <p>
                Our technicians are licensed and trained on everything from a ten-year-old Corolla to a new hybrid or
                German import. We buy the factory-level scan tools so we can find the fault, not guess at it.
              </p>
              <p>
                Most of our customers live within a few minutes — {site.neighbourhoods.slice(0, 4).join(', ')} — and
                most of them have been coming for years. We’d like to keep it that way, which is why we’ll always tell
                you when something can wait.
              </p>
            </div>
            <dl className="mt-12 grid grid-cols-3 border-y border-[var(--line)]">
              {[
                ['Est.', String(site.established)],
                ['Bays', '06'],
                ['Warranty', '24 mo'],
              ].map(([k, v], i) => (
                <div key={k} className={`py-6 ${i ? 'border-l border-[var(--line)] pl-5' : ''}`}>
                  <dt className="mono-label text-[var(--muted)]">{k}</dt>
                  <dd className="display mt-2 text-4xl sm:text-5xl">{v}</dd>
                </div>
              ))}
            </dl>
            <Button href="/#book" className="mt-10">{site.ctaOnline}</Button>
          </Reveal>
          {site.owner.name && (
            <Reveal delay={120}>
              <figure>
                {site.owner.photo && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={site.owner.photo} alt={`${site.owner.name}, ${site.owner.role}`} loading="lazy" className="photo-grade aspect-[4/5] w-full object-cover" />
                )}
                <blockquote className="mt-8 text-2xl leading-snug">“{site.owner.quote}”</blockquote>
                <figcaption className="mt-4">
                  <Label className="text-[var(--muted)]">— {site.owner.name}, {site.owner.role}</Label>
                </figcaption>
              </figure>
            </Reveal>
          )}
        </div>
      </section>
    </main>
  );
}
