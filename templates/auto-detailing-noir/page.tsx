import { site } from '@/site-config';
import { Hero } from './components/Hero';
import { ServiceCarousel } from './components/ServiceCarousel';
import { Ribbons } from './components/Ribbons';
import { StatsBar } from './components/StatsBar';
import { ReviewsCard } from './components/ReviewsCard';
import { Pricing } from './components/Pricing';
import { BeforeAfter } from './components/BeforeAfter';
import { BookingFlow } from './components/BookingFlow';
import { Reveal } from './components/Reveal';
import { CtaButton, GemIcon, Pill, SectionTitle } from './components/ui';

const FAQ_ITEMS = [
  {
    q: 'Do I need an appointment?',
    a: 'Booking online holds your slot and locks in the fixed price — no payment today. Coating and PPF are drop-off bookings; express details can often be same-day.',
  },
  {
    q: 'What does ceramic coating actually do in a Toronto winter?',
    a: 'A cured coating is slick, hydrophobic protection over your clearcoat. Road salt and brine can’t bond to it, so winter grime rinses off instead of etching in — and the gloss lasts for years, not weeks.',
  },
  {
    q: 'How much is the deposit on coating or PPF?',
    a: '20% of the package price holds your slot and comes off your final invoice. Everything else is paid at pickup.',
  },
  {
    q: 'How long does it take?',
    a: 'Express Detail is about 2 hours, Full Detail 3–5 hours. Coatings and film are next-day once everything has cured indoors.',
  },
  {
    q: 'Which areas do you serve?',
    a: `Our studio is at ${site.address}. Most clients come from ${site.neighbourhoods.slice(0, 4).join(', ')} and nearby.`,
  },
];

export default function Home() {
  return (
    <main className="bg-black">
      <Hero />
      <StatsBar />

      {/* Services carousel */}
      <section className="bg-black px-4 pb-6 pt-16 sm:pt-20">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <SectionTitle
              center
              eyebrow="Our services"
              accentWords="Protecting and perfecting"
              title={`cars across ${site.area}`}
              subtitle="From a one-morning express detail to multi-day correction and coating — every service is done indoors by certified technicians."
            />
          </Reveal>
          <Reveal delay={120} className="mt-12">
            <ServiceCarousel />
          </Reveal>
        </div>
      </section>

      <Ribbons />

      {/* Why us: reviews card + story on a hex grid */}
      <section className="hex-bg relative overflow-hidden px-4 py-20 sm:py-28">
        <div className="noir-glow absolute inset-0" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[minmax(0,420px)_1fr]">
          <Reveal>
            <ReviewsCard />
          </Reveal>
          <Reveal delay={120}>
            <Pill>Education-first service</Pill>
            <h2 className="font-display mt-5 text-2xl leading-tight text-white sm:text-4xl">
              <span className="text-accent-grad">Why</span> {site.name}?
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300">
              We walk you through every step before we start — what your paint
              needs, which products we use and why. You approve a fixed price up
              front, and your car stays in our climate-controlled indoor studio
              from drop-off to pickup.
            </p>
            <h3 className="font-display mt-8 text-sm text-white sm:text-base">
              {site.area}’s ceramic & PPF destination
            </h3>
            <ul className="mt-4 grid gap-3 text-sm text-slate-300 sm:grid-cols-2">
              {[
                'Fixed prices — approved before we start',
                'Indoor, climate-controlled curing',
                'Certified coating installers',
                `Serving ${site.area} since ${site.established}`,
              ].map((t) => (
                <li key={t} className="flex items-center gap-3">
                  <GemIcon className="h-4 w-4 shrink-0 text-[var(--accent)]" />
                  {t}
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <CtaButton href="#book">{site.ctaOnline}</CtaButton>
            </div>
          </Reveal>
        </div>
      </section>

      <Pricing />

      {/* Before / after */}
      <section className="bg-black px-4 py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <SectionTitle
              eyebrow="The difference"
              accentWords="Before"
              title="& after"
              subtitle="Drag across the photo — a Toronto winter on the left, one full detail on the right."
            />
          </Reveal>
          <Reveal delay={120}>
            <BeforeAfter />
          </Reveal>
        </div>
      </section>

      {/* Recognition */}
      {site.awards.length > 0 && (
        <section className="relative overflow-hidden border-y border-white/10 bg-[var(--noir-panel)] px-4 py-20">
          <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2">
            <Reveal>
              <Pill>Trusted by {site.area} drivers</Pill>
              <h2 className="font-display mt-5 text-2xl leading-tight text-white sm:text-4xl">
                Recognized across <span className="text-accent-grad">{site.city}</span>
              </h2>
              <ul className="mt-8 grid gap-4 sm:grid-cols-2">
                {site.awards.map((a) => (
                  <li key={a} className="flex items-start gap-3 text-sm text-slate-200">
                    <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[var(--accent)] text-xs font-bold text-black">✓</span>
                    {a}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={120}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={site.media.gallery[5] ?? site.media.heroPoster}
                alt={`${site.name} studio work`}
                loading="lazy"
                className="aspect-[4/3] w-full rounded-2xl border border-white/10 object-cover"
              />
            </Reveal>
          </div>
        </section>
      )}

      {/* Brands */}
      {site.brands.length > 0 && (
        <section className="overflow-hidden bg-black py-14" aria-label="Brands we use">
          <p className="font-display mb-8 text-center text-xs text-slate-400">Products we trust</p>
          <div className="flex w-max marquee-left [--marquee-speed:30s]" aria-hidden>
            {[...site.brands, ...site.brands, ...site.brands, ...site.brands].map((b, i) => (
              <span key={i} className="font-display px-10 text-xl text-white/40 sm:text-2xl">{b}</span>
            ))}
          </div>
          <p className="sr-only">{site.brands.join(', ')}</p>
        </section>
      )}

      {/* Booking */}
      <section className="hex-bg relative px-4 py-20 sm:py-28">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-black/70 to-black" />
        <div className="relative mx-auto max-w-3xl">
          <Reveal>
            <SectionTitle
              center
              eyebrow="Book online"
              accentWords="See your price"
              title="& book"
              subtitle="Five quick steps — package, size, add-ons, time, contact. Your fixed price before you confirm, no payment today."
            />
          </Reveal>
          <div className="mt-10">
            <BookingFlow ctaLabel="Request my booking" />
          </div>
        </div>
      </section>

      {/* Service area */}
      <section className="bg-black px-4 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl border border-white/10 bg-[var(--noir-panel)] lg:grid lg:grid-cols-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={site.media.gallery[0] ?? site.media.heroPoster}
            alt={`${site.name} in ${site.area}`}
            loading="lazy"
            className="h-64 w-full object-cover lg:h-full"
          />
          <Reveal className="p-8 sm:p-12">
            <Pill>Convenient · local · easy to reach</Pill>
            <h2 className="font-display mt-5 text-2xl leading-tight text-white sm:text-3xl">
              Serving <span className="text-accent-grad">{site.area}</span> and nearby
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">{site.address}</p>
            <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {site.neighbourhoods.map((n) => (
                <li key={n} className="flex items-center gap-2 text-sm text-slate-200">
                  <span className="text-[var(--accent)]">⌖</span> {n}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <CtaButton href="#book">Get a quote</CtaButton>
              <CtaButton href={'tel:' + site.phone.replace(/[^0-9+]/g, '')} variant="ghost">
                Call {site.phone}
              </CtaButton>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-black px-4 pb-24">
        <div className="mx-auto max-w-3xl">
          <SectionTitle center eyebrow="Good to know" accentWords="Questions," title="answered" />
          <div className="mt-10 space-y-3">
            {FAQ_ITEMS.map((f, i) => (
              <details
                key={f.q}
                open={i === 0}
                className="group rounded-xl border border-white/10 bg-[var(--noir-panel)] open:border-[var(--accent)]/50"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 font-semibold text-white [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span className="text-xl text-[var(--accent)] transition group-open:rotate-45">+</span>
                </summary>
                <p className="px-5 pb-5 text-sm leading-relaxed text-slate-400">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
