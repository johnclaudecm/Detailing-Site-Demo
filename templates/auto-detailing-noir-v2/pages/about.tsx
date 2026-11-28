import type { Metadata } from 'next';
import { site } from '@/site-config';
import { PageHeader } from '../components/PageHeader';
import { ReviewsCard } from '../components/ReviewsCard';
import { Reveal } from '../components/Reveal';
import { CtaButton } from '../components/ui';

export const metadata: Metadata = {
  title: 'About',
  description: `About ${site.name} — ceramic coating and detailing studio in ${site.area}, ${site.city}.`,
};

export default function AboutPage() {
  return (
    <main className="bg-black">
      <PageHeader eyebrow="Our story" title={`About ${site.name}`} subtitle={`Detailing and paint protection in ${site.area} since ${site.established}.`} />
      <section className="px-4 py-20">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_420px]">
          <Reveal>
            <div className="space-y-5 text-lg leading-relaxed text-slate-300">
              <p>
                {site.name} started in {site.established} with one rule: quote a fixed
                price before a drop of water touches the paint — and explain every step
                so you know exactly what your car is getting.
              </p>
              <p>
                Today our indoor, climate-controlled studio handles everything from a
                one-morning express detail to multi-day correction, ceramic coating and
                paint protection film, using professional-grade products we have tested
                against Toronto winters.
              </p>
              <p>
                Road salt, brine and slush are hard on paint. We built our services
                around that: protection that makes winter washes easy, and recovery
                packages that pull salt out instead of covering it up.
              </p>
            </div>
            <div className="mt-10">
              <CtaButton href="/#book">{site.ctaOnline}</CtaButton>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <ReviewsCard />
          </Reveal>
        </div>
      </section>
    </main>
  );
}
