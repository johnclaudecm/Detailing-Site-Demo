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

const tel = 'tel:' + site.phone.replace(/[^0-9+]/g, '');

// Section rhythm: black → panel → hex alternate so the long scroll changes
// pace. Order: proof → services → prices → book → results → people → FAQ.
export default function Home() {
  return (
    <main className="bg-black">
      <Hero />
      <StatsBar />

      {/* Services carousel — black */}
      <section id="services" className="scroll-mt-20 bg-black px-4 pb-4 pt-16 sm:pt-20">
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

      {/* Why us — hex */}
      <section className="hex-bg relative overflow-hidden px-4 py-20 sm:py-24">
        <div className="noir-glow absolute inset-0" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[minmax(0,420px)_1fr]">
          <Reveal>
            <ReviewsCard />
          </Reveal>
          <Reveal delay={120}>
            <Pill>Education-first service</Pill>
            <h2 className="font-display mt-5 break-words text-balance text-2xl leading-tight text-white sm:text-4xl">
              <span className="text-accent-grad">Why</span> {site.name}?
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-200">
              We walk you through every step before we start — what your paint
              needs, which products we use and why. You approve a fixed price up
              front, and your car stays in our climate-controlled indoor studio
              from drop-off to pickup.
            </p>
            <h3 className="font-display mt-8 text-sm text-white sm:text-base">
              {site.area}’s ceramic & PPF destination
            </h3>
            <ul className="mt-4 grid gap-3 text-sm text-slate-200 sm:grid-cols-2">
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
              <CtaButton href="#packages">See our prices</CtaButton>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Pricing — black + glow */}
      <Pricing />

      {/* Booking — hex, straight after the prices */}
      <section className="hex-bg relative px-4 py-20 sm:py-24">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-black/70 to-black" />
        <div className="relative mx-auto max-w-3xl">
          <Reveal>
            <SectionTitle
              center
              eyebrow="Book online"
              accentWords="Lock in"
              title="your price"
              subtitle="Five quick steps — package, size, add-ons, time, contact. Your fixed price before you confirm, no payment today."
            />
          </Reveal>
          <div className="mt-10">
            <BookingFlow ctaLabel="Lock in my price" />
          </div>
          <p className="mt-5 text-center text-sm text-slate-200">
            Fully insured · Indoor climate-controlled studio · Certified coating installers
          </p>
        </div>
      </section>

      {/* Before / after — panel */}
      <section className="border-y border-white/10 bg-[var(--noir-panel)] px-4 py-20 sm:py-24">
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

      {/* Meet the owner — black */}
      {site.owner.name && (
        <section className="bg-black px-4 py-20 sm:py-24">
          <div className="mx-auto grid max-w-5xl items-center gap-10 md:grid-cols-[minmax(0,440px)_1fr] md:gap-14">
            <Reveal>
              <div className="relative">
                <div className="absolute -inset-3 rounded-3xl border border-[var(--accent)]/30" aria-hidden />
                {site.owner.photo && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={site.owner.photo}
                    alt={`${site.owner.name}, ${site.owner.role}`}
                    width={760}
                    height={950}
                    loading="lazy"
                    decoding="async"
                    className="relative aspect-[4/5] w-full rounded-2xl object-cover"
                  />
                )}
              </div>
            </Reveal>
            <Reveal delay={120}>
              <Pill>Meet the owner</Pill>
              <span className="font-display mt-6 block h-10 text-7xl leading-none text-[var(--accent)]" aria-hidden>“</span>
              <blockquote className="text-xl leading-relaxed text-white sm:text-2xl">
                {site.owner.quote}
              </blockquote>
              <p className="font-display mt-6 text-base text-white">{site.owner.name}</p>
              <p className="mt-1 text-sm font-semibold uppercase tracking-widest text-slate-300">
                {site.owner.role} · {site.name}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <CtaButton href="#book">Book with {site.owner.name.split(' ')[0]}</CtaButton>
                <CtaButton href={tel} variant="dark">
                  Call {site.phone}
                </CtaButton>
              </div>
            </Reveal>
          </div>
        </section>
      )}

      {/* Recognition — hex, badge grid */}
      {site.awards.length > 0 && (
        <section className="hex-bg relative overflow-hidden border-y border-white/10 px-4 py-20">
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-black/60" />
          <div className="relative mx-auto max-w-7xl">
            <Reveal>
              <SectionTitle
                center
                eyebrow={`Trusted by ${site.area} drivers`}
                accentWords="Recognized"
                title={`across ${site.city}`}
              />
            </Reveal>
            <ul className="mx-auto mt-12 grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {site.awards.map((a, i) => (
                <li key={a}>
                  <Reveal delay={i * 80} className="h-full">
                    <div className="flex h-full flex-col items-center rounded-2xl border border-[var(--accent)]/30 bg-black/60 px-5 py-7 text-center backdrop-blur">
                      <span className="relative grid h-14 w-14 place-items-center">
                        <GemIcon className="absolute h-14 w-14 text-[var(--accent)]/20" />
                        <GemIcon className="relative h-7 w-7 text-[var(--accent)]" />
                      </span>
                      <span className="font-display mt-4 text-xs leading-relaxed text-white">{a.split(' — ')[0]}</span>
                      {a.includes(' — ') && (
                        <span className="mt-2 text-sm text-slate-300">{a.split(' — ')[1]}</span>
                      )}
                    </div>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Brands — black */}
      {site.brands.length > 0 && (
        <section className="overflow-hidden bg-black py-12" aria-label="Products we use">
          <p className="font-display mb-7 text-center text-xs text-slate-300">Products we trust</p>
          <div className="marquee-pausable flex w-max marquee-left [--marquee-speed:30s]" aria-hidden>
            {[...site.brands, ...site.brands, ...site.brands, ...site.brands].map((b, i) => (
              <span key={i} className="flex items-center">
                <span className="font-display px-8 text-xl tracking-wider text-white/70 sm:px-10 sm:text-2xl">{b}</span>
                <GemIcon className="h-4 w-4 text-[var(--accent)]/60" />
              </span>
            ))}
          </div>
          <p className="sr-only">{site.brands.join(', ')}</p>
        </section>
      )}

      {/* Service area — panel card on black */}
      <section className="bg-black px-4 pb-20 pt-8 sm:pb-24">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl border border-white/10 bg-[var(--noir-panel)] lg:grid lg:grid-cols-2">
          {/* photo fills its column; the text side sets the card height */}
          <div className="relative h-64 lg:h-auto">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={site.media.gallery[0] ?? site.media.heroPoster}
              alt={`${site.name} in ${site.area}`}
              width={1600}
              height={1067}
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
          <Reveal className="p-8 sm:p-12">
            <Pill>Convenient · local · easy to reach</Pill>
            <h2 className="font-display mt-5 break-words text-balance text-2xl leading-tight text-white sm:text-3xl">
              Serving <span className="text-accent-grad">{site.area}</span> and nearby
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-200">{site.address}</p>
            <p className="mt-1 text-sm font-semibold text-white">Open {site.hoursShort}</p>
            <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {site.neighbourhoods.map((n) => (
                <li key={n} className="flex items-center gap-2 text-sm text-slate-200">
                  <span className="text-[var(--accent)]" aria-hidden>⌖</span> {n}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <CtaButton href="#book">Book online</CtaButton>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQ — black */}
      <section className="bg-black px-4 pb-24 pt-8">
        <div className="mx-auto max-w-3xl">
          <SectionTitle center eyebrow="Good to know" accentWords="Questions," title="answered" />
          <div className="mt-10 space-y-3">
            {FAQ_ITEMS.map((f, i) => (
              <details
                key={f.q}
                name="faq"
                open={i === 0}
                className="group rounded-xl border border-white/10 bg-[var(--noir-panel)] open:border-[var(--accent)]/50"
              >
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 p-5 font-semibold text-white [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span className="text-xl text-[var(--accent)] transition group-open:rotate-45" aria-hidden>+</span>
                </summary>
                <p className="px-5 pb-5 text-sm leading-relaxed text-slate-300">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
