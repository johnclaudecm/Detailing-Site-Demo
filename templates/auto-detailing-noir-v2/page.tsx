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
import { CheckIcon, CtaButton, HexCluster, Pill, SectionTitle, ShieldLogo, SocialHexRow } from './components/ui';

const FAQ_ITEMS = [
  {
    q: 'Do I need an appointment?',
    a: 'Yes — book online or call. Booking holds your slot and locks in the fixed price; nothing is paid online. Coating and PPF take a 20% deposit by phone, off your final invoice. Express details can often be same-day.',
  },
  {
    q: 'What does ceramic coating actually do in a Toronto winter?',
    a: 'A cured coating is slick, hydrophobic protection over your clearcoat. Road salt and brine can’t bond to it, so winter grime rinses off instead of etching in — and the gloss lasts for years, not weeks.',
  },
  {
    q: 'How much is the deposit on coating or PPF?',
    a: '20% of the package price, taken by phone when we confirm, holds your slot and comes off your final invoice. Everything else is paid at pickup.',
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
            <ul className="mt-4 grid gap-3 text-sm text-slate-200 sm:grid-cols-2">
              {[
                'Fixed prices — approved before we start',
                'Indoor, climate-controlled curing',
                'Certified coating installers',
                'Express details, often same-day',
              ].map((t) => (
                <li key={t} className="flex items-center gap-3">
                  <CheckIcon className="h-5 w-5 shrink-0 text-[var(--accent)]" />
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
              subtitle="Five quick steps — package, size, add-ons, time, contact. Your fixed price before you confirm — nothing paid online."
            />
          </Reveal>
          <div className="mt-10">
            <BookingFlow ctaLabel="Book my price" />
          </div>
          <p className="mt-5 text-center text-sm text-slate-200">
            Fully insured · Indoor climate-controlled studio · Certified coating installers
          </p>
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

      {/* Recognition — SPEC #11 "window": fixed photo, slanted glass panel + photo card */}
      {site.awards.length > 0 && (
        <section
          className="window-bg clip-window px-4 py-24 sm:py-32"
          style={{ backgroundImage: `url(${site.media.gallery[5] ?? site.media.heroPoster})` }}
        >
          <div className="relative mx-auto grid max-w-6xl items-center gap-6 lg:grid-cols-[1.45fr_1fr]">
            <Reveal className="glass-panel clip-panel px-6 py-14 sm:px-12 sm:py-16">
              <Pill>A record you can check</Pill>
              <h2 className="font-display mt-5 break-words text-balance text-2xl leading-tight text-white sm:text-3xl">
                {site.name} is <span className="text-[var(--accent)]">recognized across</span> {site.city}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-200">
                Since {site.established} we have set the standard for detailing and protection in {site.area}:
                certified installers, an insured indoor studio and fixed prices agreed before we start.
              </p>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {site.awards.map((a) => (
                  <li key={a} className="flex items-start gap-2.5 text-sm text-slate-100">
                    <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                    {a.split(' — ')[0]}
                  </li>
                ))}
              </ul>
              <div className="mt-8 grid gap-3 sm:flex sm:flex-wrap">
                <CtaButton href="#book">{site.ctaOnline}</CtaButton>
                <CtaButton href={tel} variant="dark">Call {site.phone}</CtaButton>
              </div>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${site.name} ${site.address}`)}`}
                className="mt-6 inline-block py-3 text-sm font-semibold text-[var(--accent)] underline underline-offset-4"
              >
                Check our Google reviews
              </a>
            </Reveal>
            <Reveal delay={120} className="relative hidden lg:block">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={site.media.gallery[0]}
                alt={`Finished work at ${site.name}`}
                width={600}
                height={800}
                loading="lazy"
                decoding="async"
                className="clip-card aspect-[3/4] w-full object-cover"
              />
              <HexCluster className="absolute -left-12 top-1/2 -translate-y-1/2" />
            </Reveal>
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
                <ShieldLogo className="h-5 w-4 text-[var(--accent)]/60" />
              </span>
            ))}
          </div>
          <p className="sr-only">{site.brands.join(', ')}</p>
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
                Our studio is at {site.address}. Open {site.hoursShort}. Drivers come to us from across the area, including:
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
            <ShieldLogo className="bounce-loop pointer-events-none absolute -bottom-16 -right-6 hidden h-48 w-36 text-[var(--accent)] drop-shadow-[0_20px_30px_rgba(0,0,0,.6)] lg:block xl:-right-16 xl:h-60 xl:w-44" />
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
                <p className="px-5 pb-5 text-sm leading-relaxed text-slate-300">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      {/* Social — SPEC #16: title, hex icons, photo tiles; ribbons cross below */}
      <section className="bg-black px-4 pb-16 pt-8">
        <div className="mx-auto max-w-7xl text-center">
          <Pill>Follow along</Pill>
          <h2 className="font-display mx-auto mt-5 max-w-3xl text-balance text-2xl leading-tight text-white sm:text-3xl">
            Follow <span className="text-[var(--accent)]">{site.name}</span> on social media
          </h2>
          <SocialHexRow className="mt-6 justify-center" />
          <ul className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto lg:grid lg:grid-cols-4 lg:overflow-visible">
            {site.media.gallery.slice(2, 6).map((src) => (
              <li key={src} className="w-[72%] shrink-0 snap-start sm:w-[44%] lg:w-auto">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={src}
                  alt=""
                  width={600}
                  height={600}
                  loading="lazy"
                  decoding="async"
                  className="aspect-square w-full rounded-md border border-[var(--accent)]/40 object-cover"
                />
              </li>
            ))}
          </ul>
        </div>
      </section>
      <Ribbons />
    </main>
  );
}
