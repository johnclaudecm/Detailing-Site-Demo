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
import { RotatingGallery } from './components/RotatingGallery';
import { CheckIcon, CtaButton, HexCluster, Pill, SectionTitle, ShieldLogo } from './components/ui';
import { PACKAGES, money } from './components/packages';

const FAQ_ITEMS = [
  {
    q: 'Do I need an appointment?',
    a: 'Yes — book online or call. Booking holds your slot and locks in the fixed price. Express details can often be same-day — call to check.',
  },
  {
    q: 'What does ceramic coating actually do in a Toronto winter?',
    a: 'A cured coating is slick, hydrophobic protection over your clearcoat. Road salt and brine can’t bond to it, so winter grime rinses off instead of etching in — and the gloss lasts for years, not weeks.',
  },
  {
    q: 'How much is the deposit on coating or PPF?',
    a: '20% of the package price, paid by a secure link we text you when we confirm, holds your slot and comes off your final invoice. Need to move or cancel? Tell us 48 hours before drop-off and it’s refunded in full. Everything else is paid at pickup.',
  },
  {
    q: 'Is coating or PPF covered by a warranty?',
    a: 'Yes. Coatings and film carry the maker’s warranty, registered in your name. We go over the terms before we start and send you home with written aftercare steps.',
  },
  {
    q: 'How long does it take?',
    a: 'Express Detail is about 2 hours, Full Detail 3–5 hours. Coatings and film are next-day once everything has cured indoors.',
  },
  {
    q: 'Which areas do you serve?',
    a: `Our studio is at ${site.address}. Most clients come from ${site.neighbourhoods.slice(0, 4).join(', ')} and nearby. Every job is done in the studio — we don’t offer mobile detailing.`,
  },
];

const tel = 'tel:' + site.phone.replace(/[^0-9+]/g, '');

// Section rhythm: black → panel → hex alternate so the long scroll changes
// pace. Order: proof → services → prices → why us (+ awards) → book → results → people → area → FAQ → Book/Call.
export default function Home() {
  return (
    <main className="bg-black">
      <Hero />
      <StatsBar />

      {/* Services carousel — black */}
      <section id="services" className="scroll-mt-20 bg-black px-4 pb-16 pt-16 sm:pt-20">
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

      {/* Pricing — first price one scroll after the services */}
      <Pricing />

      <Ribbons />

      {/* Why us — hex */}
      <section className="relative overflow-hidden bg-black px-4 py-20 sm:py-24">
        {/* SPEC #10: hex line art left, teal diagonal glow right */}
        <div className="hex-bg hex-art absolute inset-y-0 left-0 w-1/2 opacity-60 [mask-image:linear-gradient(90deg,#000_20%,transparent)]" />
        <div className="absolute inset-0 bg-[linear-gradient(120deg,transparent_55%,rgba(29,204,187,.22)_85%,rgba(29,204,187,.05))]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[minmax(0,420px)_1fr]">
          <Reveal>
            <ReviewsCard />
          </Reveal>
          <Reveal delay={120}>
            <Pill>Education-first service</Pill>
            <h2 className="font-display mt-5 break-words text-balance text-2xl leading-tight text-white sm:text-4xl">
              <span className="text-[var(--accent)]">Why</span> {site.name}?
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
            {/* r4 #8: the lead's awards live here (no separate recognition section); generic points when blank */}
            <ul className="mt-4 grid gap-3 text-sm text-slate-200 sm:grid-cols-2">
              {(site.awards.length > 0
                ? site.awards.map((a) => a.split(' — ')[0])
                : [
                    'Fixed prices — approved before we start',
                    'Indoor, climate-controlled curing',
                    'Certified coating installers',
                    'Express details, often same-day',
                  ]
              ).map((t) => (
                <li key={t} className="flex items-center gap-3">
                  <CheckIcon className="h-5 w-5 shrink-0 text-[var(--accent)]" />
                  {t}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2">
              <CtaButton href="#book">{site.ctaOnline}</CtaButton>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${site.name} ${site.address}`)}`}
                className="inline-block py-3 text-sm font-semibold text-[var(--accent)] underline underline-offset-4"
              >
                Check our Google reviews
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Booking — hex; every price button jumps here */}
      <section className="hex-bg relative px-4 py-20 sm:py-24">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-black/70 to-black" />
        <div className="relative mx-auto max-w-3xl">
          <Reveal>
            <SectionTitle
              center
              eyebrow="Book online"
              accentWords="Lock in"
              title="your price"
              subtitle="Package, size, a day and your phone number. Your fixed price shows before you send; extras are optional."
            />
          </Reveal>
          <div className="mt-10">
            <BookingFlow ctaLabel={site.ctaOnline} />
          </div>
        </div>
      </section>

      {/* Before / after — panel */}
      <section className="relative overflow-hidden bg-black px-4 py-20 sm:py-24">
        <div className="hex-bg hex-art absolute inset-y-0 left-0 w-1/2 opacity-50 [mask-image:linear-gradient(90deg,#000_20%,transparent)]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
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
                <HexCluster className="absolute -right-8 bottom-10 z-10 hidden md:flex" />
                {site.owner.photo && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={site.owner.photo}
                    alt={`${site.owner.name}, ${site.owner.role}`}
                    width={760}
                    height={950}
                    loading="lazy"
                    decoding="async"
                    className="clip-card relative aspect-[4/5] w-full object-cover"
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
              <div className="mt-8">
                <CtaButton href="#book">Book with {site.owner.name.split(' ')[0]}</CtaButton>
              </div>
            </Reveal>
          </div>
        </section>
      )}

      {/* Service area — SPEC #13/#14: fixed photo row, rotating gallery card, glass panel, bouncing shield */}
      <section
        className="window-bg clip-window px-4 py-24 sm:py-32"
        style={{ backgroundImage: `url(${site.media.heroPoster})` }}
      >
        <div className="relative mx-auto grid max-w-6xl items-center gap-6 lg:grid-cols-[1fr_1.6fr]">
          <RotatingGallery
            photos={site.media.gallery.slice(1, 4)}
            alt={`Recent work at ${site.name}`}
            className="clip-card hidden aspect-[3/4] lg:block"
          />
          <div className="relative">
            <Reveal className="glass-panel clip-card px-6 py-14 sm:px-12 sm:py-16">
              <Pill>Convenient · local · easy to reach</Pill>
              <h2 className="font-display mt-5 break-words text-balance text-2xl leading-tight text-white sm:text-3xl">
                Serving <span className="text-[var(--accent)]">{site.area}</span> and nearby
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-200">
                Our studio is at {site.address}. Open {site.hoursShort}. Studio only, no mobile service — drivers come to us from across the area, including:
              </p>
              <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {site.neighbourhoods.map((n) => (
                  <li key={n} className="flex items-center gap-2 text-sm text-slate-100">
                    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 text-[var(--accent)]" fill="currentColor" aria-hidden>
                      <path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z" />
                    </svg>
                    {n}
                  </li>
                ))}
              </ul>
              <div className="mt-8 grid gap-3 sm:flex sm:flex-wrap">
                <CtaButton href="#book">{site.ctaOnline}</CtaButton>
                <CtaButton href={tel} variant="dark">Call {site.phone}</CtaButton>
              </div>
            </Reveal>
            <Reveal className="pointer-events-none absolute -bottom-16 -right-6 hidden h-48 w-36 lg:block xl:-right-16 xl:h-60 xl:w-44">
              <ShieldLogo className="bounce-once h-full w-full text-[var(--accent)] drop-shadow-[0_20px_30px_rgba(0,0,0,.6)]" />
            </Reveal>
          </div>
        </div>
      </section>

      {/* FAQ — black */}
      <section className="bg-black px-4 py-20 sm:py-24">
        <div className="mx-auto max-w-3xl">
          <SectionTitle center eyebrow="Good to know" accentWords="Questions," title="answered" />
          <div className="mt-10 space-y-3">
            {FAQ_ITEMS.map((f, i) => (
              <details
                key={f.q}
                name="faq"
                open={i === 0}
                className="group rounded-md border border-white/15 bg-[var(--noir-card)] transition-colors duration-200 hover:border-[var(--accent)] open:border-[var(--accent)]"
              >
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 p-5 font-semibold text-white [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span className="clip-hex grid h-8 w-9 shrink-0 place-items-center bg-[var(--accent)] text-lg font-bold text-black" aria-hidden><span className="transition-transform duration-200 group-open:rotate-45">+</span></span>
                </summary>
                <p className="px-5 pb-5 text-sm leading-relaxed text-slate-200">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      {/* Closing CTA — r4 #6: the page ends on Book/Call, not social (icons live in the footer) */}
      <section className="hex-bg relative overflow-hidden px-4 py-20 sm:py-24">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-black/60 to-black" />
        <div className="relative mx-auto max-w-3xl text-center">
          <h2 className="font-display text-balance text-2xl leading-tight text-white sm:text-4xl">
            <span className="text-[var(--accent)]">Ready</span> when you are
          </h2>
          <p className="mt-4 text-base text-slate-200">
            Fixed price from {money(PACKAGES[0].prices[0])} · open {site.hoursShort}
          </p>
          <div className="mt-8 grid gap-3 sm:flex sm:justify-center">
            <CtaButton href="#book">{site.ctaOnline}</CtaButton>
            <CtaButton href={tel} variant="dark">Call {site.phone}</CtaButton>
          </div>
        </div>
      </section>
    </main>
  );
}
