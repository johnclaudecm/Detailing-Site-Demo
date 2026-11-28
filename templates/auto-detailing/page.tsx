import { Hero } from '@site-core/components/Hero';
import { TrustStrip } from '@site-core/components/TrustStrip';
import { SectionHeading } from '@site-core/components/SectionHeading';
import { FAQ } from '@site-core/components/FAQ';
import { ProductLogos } from './components/ProductLogos';
import { PackageCards } from './components/PackageCards';
import { AddOns } from './components/AddOns';
import { BeforeAfter } from './components/BeforeAfter';
import { SeasonalCTA } from './components/SeasonalCTA';
import { ReviewStrip } from './components/ReviewStrip';
import { DetailBookingFlow } from './components/DetailBookingFlow';
import { site } from '@/site-config';

const PERKS = [
  'Fixed prices — see them before you book',
  'Ceramic = road-salt protection',
  'Condo & underground parkade friendly',
  'IDA-certified detailers',
];

const WHY_US = [
  {
    title: 'Fixed price, approved upfront',
    body: 'Every package and add-on has a price on the board. You approve the total before we start — no hourly meters, no surprise extras on the invoice. Prices in CAD + HST.',
  },
  {
    title: 'Ceramic beats Toronto road salt',
    body: 'A cured ceramic coating sheds road salt, brine and grime instead of letting them etch into clearcoat. Winter washes rinse clean in minutes, and the gloss lasts.',
  },
  {
    title: 'Parkade-friendly setups',
    body: 'Condo or underground parking? We bring portable water and low-noise extraction, so we can detail right where your car lives — no pressure washing your neighbours’ walls.',
  },
  {
    title: 'Local & family-owned',
    body: `Serving ${site.area} since ${site.established}. Rated ${site.rating.toFixed(1)} stars by ${site.reviewCount.toLocaleString('en-CA')} Google reviewers.`,
  },
];

const FAQ_ITEMS = [
  {
    question: 'Do I need an appointment?',
    answer:
      'Booking online holds your slot and locks in the fixed price — no payment today. Drop-ins are welcome when a bay is free, but weekends fill up fast.',
  },
  {
    question: 'What does ceramic coating actually do in a Toronto winter?',
    answer:
      'A cured ceramic coating is slick, hydrophobic protection over your paint. Road salt and brine cannot bond to it the way they bond to bare clearcoat, so winter grime rinses off instead of etching in — and it stays glossy all season.',
  },
  {
    question: 'Can you detail in a condo or underground parkade?',
    answer:
      'Yes. Our portable water and low-noise setup works in most condo and underground parkades. Bring your building’s management approval if they require it, and book a visitor or ground-level bay.',
  },
  {
    question: 'How much is the deposit on coating or PPF?',
    answer:
      '20% of the package price holds your ceramic coating or PPF slot, and it comes off your final invoice. Everything else is paid at pickup — no payment today when you book online.',
  },
  {
    question: 'Which areas do you serve?',
    answer:
      'North York, Etobicoke, Scarborough and Vaughan. Most of our customers are within a 15-minute drive of the shop on Yonge Street.',
  },
  {
    question: 'How long does a detail take?',
    answer:
      'Express Detail is about 2 hours, Full Detail runs 3–5 hours, and coating bookings are drop-offs — ready the next day once the coating cures.',
  },
];

export default function Home() {
  return (
    <main>
      <Hero
        headline={site.headline}
        subline={site.eyebrow}
        badge={`Ceramic certified · Serving ${site.area} since ${site.established}`}
        rating={site.rating}
        reviewCount={site.reviewCount}
        phone={site.phone}
        address={site.address}
        hours={site.hoursShort}
        ctaLabel={site.ctaOnline}
        ctaHref="#book"
        secondaryCtaLabel={`Call ${site.phone}`}
        videoSrc={site.media.heroVideo}
        posterSrc={site.media.heroPoster}
      />
      <ProductLogos />
      <TrustStrip items={PERKS} />
      <ReviewStrip />

      <PackageCards />

      <AddOns />

      <BeforeAfter />

      {/* Why-us trust block */}
      <section className="bg-slate-50 px-4 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow={`Why ${site.area} drivers choose us`}
            title="Detailing built for Toronto winters"
            subtitle="Fixed prices, certified products and setups that work in parkades — not just driveways."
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

      <SeasonalCTA
        ctaLabel={site.ctaOnline}
        ctaHref="#book"
        phone={site.phone}
      />

      {/* Booking */}
      <section className="px-4 py-16 sm:py-20">
        <div className="mx-auto max-w-3xl">
          <SectionHeading
            eyebrow="Book online"
            title={site.ctaOnline}
            subtitle="Five quick steps — package, size, add-ons, time, contact. See your fixed price before you confirm."
            center
          />
          <div className="mt-8">
            <DetailBookingFlow ctaLabel="Request my booking" />
          </div>
        </div>
      </section>

      <FAQ items={FAQ_ITEMS} />
    </main>
  );
}
