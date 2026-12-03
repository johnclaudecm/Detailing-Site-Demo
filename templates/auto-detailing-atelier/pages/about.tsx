import type { Metadata } from 'next';
import { site } from '@/site-config';
import { PageHeader } from '../components/PageHeader';
import { Reveal } from '../components/Reveal';
import { Button } from '../components/ui';

export const metadata: Metadata = {
  title: 'The atelier',
  description: `About ${site.name} — a one-car-at-a-time detailing studio in ${site.area}.`,
};

export default function AboutPage() {
  return (
    <main>
      <PageHeader eyebrow="The atelier" title={<>Small on purpose, <em className="italic">since {site.established}.</em></>} />
      <section className="px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[1.3fr_1fr]">
          <Reveal>
            <div className="max-w-2xl space-y-6 text-lg leading-relaxed text-[var(--muted)]">
              <p>
                {site.name} began in {site.established} with a simple idea: a detailing studio should work like a
                tailor, not a car wash. One car in the bay, a fixed price agreed after we have looked at the paint
                together, and no hurry.
              </p>
              <p>
                We correct and protect paint for owners across {site.neighbourhoods.slice(0, 3).join(', ')} and nearby —
                daily drivers that deserve better, and weekend cars that deserve the best. Coatings cure indoors
                overnight; film is cut to the panel, not stretched to fit.
              </p>
              <p>Every visit ends the same way: a walk-around in good light, written aftercare, and an honest word on what the car will need next.</p>
            </div>
            <Button href="/#book" className="mt-10">{site.ctaOnline}</Button>
          </Reveal>
          {site.owner.name && (
            <Reveal delay={120}>
              <figure>
                {site.owner.photo && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={site.owner.photo} alt={`${site.owner.name}, ${site.owner.role}`} loading="lazy" className="aspect-[4/5] w-full rounded-2xl object-cover" />
                )}
                <blockquote className="font-display mt-8 text-3xl leading-snug">“{site.owner.quote}”</blockquote>
                <figcaption className="mt-4 text-sm text-[var(--muted)]">— {site.owner.name}, {site.owner.role}</figcaption>
              </figure>
            </Reveal>
          )}
        </div>
      </section>
    </main>
  );
}
