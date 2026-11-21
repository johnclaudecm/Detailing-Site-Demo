import { Hero } from '@site-core/components/Hero';
import { TrustStrip } from '@site-core/components/TrustStrip';
import { ServiceCards } from '@site-core/components/ServiceCards';
import { FeaturedCTA } from '@site-core/components/FeaturedCTA';
import { BookingFlow } from '@site-core/components/BookingFlow';
import { FAQ } from '@site-core/components/FAQ';
import { SectionHeading } from '@site-core/components/SectionHeading';
import { site } from '@/site-config';

const PERKS = [
  '24-month / 40,000 km warranty',
  'Free shuttle service',
  'Loaner vehicles',
  'Financing available',
  'Open Saturdays',
];

const WHY_US = [
  {
    title: 'Licensed 310S technicians',
    body: 'Every mechanic is a licensed 310S-certified technician in good standing with the Ontario College of Trades.',
  },
  {
    title: 'Approve before we start',
    body: 'You get a clear quote and approve it before any wrench turns. No surprises on the invoice — prices in CAD + HST.',
  },
  {
    title: 'Warranty on parts & labour',
    body: '24 months or 40,000 km on everything we sell and install. If it fails in the window, it is on us.',
  },
  {
    title: 'Local & family-owned',
    body: `Serving ${site.area} since ${site.established}. Rated ${site.rating.toFixed(1)} stars by ${site.reviewCount.toLocaleString('en-CA')} local drivers.`,
  },
];

export default function Home() {
  return (
    <main>
      <Hero
        headline={site.headline}
        subline={site.eyebrow}
        badge={`Family-owned · Serving ${site.area} since ${site.established}`}
        rating={site.rating}
        reviewCount={site.reviewCount}
        phone={site.phone}
        address={site.address}
        hours={site.hoursShort}
        ctaLabel={site.ctaOnline}
        ctaHref="#book"
        secondaryCtaLabel={`Call ${site.phone}`}
      />
      <TrustStrip items={PERKS} />

      <ServiceCards ctaHref="#book" />

      {/* Why-us trust block */}
      <section className="bg-slate-50 px-4 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow={`Why ${site.area} drivers choose us`}
            title="Repair you can trust, priced before we start"
            subtitle="No dealer markup, no upsell scripts — just licensed techs who explain the work."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_US.map((item) => (
              <article
                key={item.title}
                className="rounded-2xl border border-slate-200 bg-white p-6"
              >
                <h3 className="font-bold text-slate-900">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <FeaturedCTA ctaLabel={site.ctaOnline} ctaHref="#book" phone={site.phone} />

      {/* Booking */}
      <section className="px-4 py-16 sm:py-20">
        <div className="mx-auto max-w-3xl">
          <SectionHeading
            eyebrow="Book online"
            title={site.ctaOnline}
            subtitle="Four quick steps — service, vehicle, time, contact. Takes under a minute and no payment today."
            center
          />
          <div className="mt-8">
            <BookingFlow ctaLabel="Request my booking" />
          </div>
        </div>
      </section>

      <FAQ />
    </main>
  );
}
