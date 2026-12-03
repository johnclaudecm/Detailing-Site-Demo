import { site } from '@/site-config';
import { Hero } from './components/Hero';
import { ServiceRows } from './components/ServiceRows';
import { Tiles } from './components/Tiles';
import { WordReveal } from './components/WordReveal';
import { Process } from './components/Process';
import { PackageCards } from './components/PackageCards';
import { BeforeAfter } from './components/BeforeAfter';
import { Reviews } from './components/Reviews';
import { BookingFlow } from './components/BookingFlow';
import { Reveal } from './components/Reveal';
import { Button, SectionHead, tel } from './components/ui';

const FAQ_ITEMS = [
  {
    q: 'Do I need an appointment?',
    a: `Yes — we work on one car at a time, so every visit is booked. Book online or call ${site.phone}. Sundays and Mondays are by appointment only.`,
  },
  {
    q: 'What does ceramic coating do through an Ontario winter?',
    a: 'A cured coating is a hard, slick layer over your clear coat. Salt and brine can’t bond to it, so winter grime rinses off instead of etching in — and the gloss lasts for years, not weeks.',
  },
  {
    q: 'What warranty comes with a coating or film?',
    a: 'Every coating is registered with the manufacturer for its full term — 3 or 7 years — and comes with a written warranty and an aftercare guide. Film carries a 10-year manufacturer warranty against yellowing, cracking and peeling.',
  },
  {
    q: 'Is my car insured while it’s with you?',
    a: 'Yes. The studio carries full garage liability insurance for every car in our care, and the bay is locked and alarmed overnight.',
  },
  {
    q: 'Can you pick up my car, or lend me one?',
    a: 'For coating and film bookings we collect and return your car within Oakville at no charge. We don’t keep loaner cars, but we’re happy to drop you home or at the GO station.',
  },
  {
    q: 'Coating or paint protection film?',
    a: 'Film stops stone chips; coating makes paint easy to clean and keeps it glossy. Many clients film the front clip and coat the rest. We’ll look at the car and recommend honestly.',
  },
  {
    q: 'How does the deposit work?',
    a: 'Coating and film bookings hold the slot with a 20% deposit, sent as a secure link once we confirm. It comes off your final invoice and is refunded in full if you move or cancel 48 hours ahead.',
  },
  {
    q: 'How long will you have my car?',
    a: 'A Signature Wash is about three hours and an interior same-day. Correction takes one to two days; coatings and film are two days so everything cures indoors.',
  },
  {
    q: 'Which areas do you serve?',
    a: `The atelier is at ${site.address}. Most clients come from ${site.neighbourhoods.slice(0, 5).join(', ')} and nearby. All work is done in the studio — no mobile service.`,
  },
];

export default function Home() {
  return (
    <main>
      <Hero />

      {/* 3. Services — numbered rows with faint photos */}
      <section id="services" className="scroll-mt-24 px-5 py-24 sm:px-8 sm:py-32">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <SectionHead
              eyebrow="Our services"
              title={<>Six services, <em className="italic">from first wash to film.</em></>}
              link={{ href: '/services', label: 'All services' }}
            />
          </Reveal>
          <Reveal delay={100} className="mt-12">
            <ServiceRows />
          </Reveal>
        </div>
      </section>

      {/* 4. Hover tiles */}
      <section className="px-2 pb-24 sm:px-3 sm:pb-32">
        <Reveal>
          <Tiles />
        </Reveal>
      </section>

      {/* 5. Word reveal + pinned process */}
      <section aria-label="How we work" className="bg-[var(--paper)]">
        <div className="mx-auto max-w-6xl px-5 pb-8 pt-28 sm:px-8 sm:pt-40">
          <WordReveal first="Paint remembers everything." second="We take the years back off it, one panel at a time." />
        </div>
        <Process />
      </section>

      {/* 6. Packages */}
      <section id="packages" className="scroll-mt-24 px-5 py-24 sm:px-8 sm:py-32">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <SectionHead
              eyebrow="Packages"
              title={<>Fixed prices, <em className="italic">agreed before we start.</em></>}
              lead="Every price is in CAD + HST. Tap a package to book it — you’ll see the exact figure before you send anything."
            />
          </Reveal>
          <Reveal delay={100} className="mt-12">
            <PackageCards />
          </Reveal>
        </div>
      </section>

      {/* 7. Before / after */}
      <section className="px-5 pb-24 sm:px-8 sm:pb-32">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
          <Reveal>
            <p className="eyebrow text-[var(--accent)]">The difference</p>
            <h2 className="font-display mt-4 text-4xl leading-[1.05] sm:text-5xl">
              One winter, <em className="italic">one visit.</em>
            </h2>
            <p className="mt-5 max-w-sm leading-relaxed text-[var(--muted)]">
              Drag across the photo: road salt on the left, the same car after a decon, correction and coating on the right.
            </p>
          </Reveal>
          <Reveal delay={100}>
            <BeforeAfter />
          </Reveal>
        </div>
      </section>

      {/* 8. Reviews */}
      <Reviews />

      {/* 9. Statement band — inset photo panel, huge faded serif */}
      <section className="px-3 py-3 sm:px-5 sm:py-5">
        <div className="on-dark relative isolate overflow-hidden rounded-2xl bg-[var(--ink)] text-white">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={site.media.gallery[0]} alt="" loading="lazy" decoding="async" className="photo-grade absolute inset-0 -z-10 h-full w-full object-cover opacity-80" />
          <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-br from-black/60 via-black/30 to-black/60" />
          <div className="grid min-h-[34rem] gap-10 p-6 sm:p-12 lg:min-h-[40rem] lg:grid-cols-[1.4fr_1fr] lg:p-16">
            <Reveal>
              <p className="eyebrow text-white/80">The atelier</p>
              <h2 className="font-display mt-5 text-balance text-5xl leading-[0.98] text-white/80 sm:text-7xl lg:text-[6.5rem]">
                Nothing leaves before the coating has cured.
              </h2>
            </Reveal>
            <Reveal delay={150} className="self-end">
              <p className="max-w-sm text-base leading-relaxed text-white/90">
                One bay, filtered light and a steady 20°C. Coatings cure indoors overnight, so you collect a finished car — not one that needs another day.
              </p>
              <Button href="/about" variant="outlineLight" className="mt-8">
                Inside the atelier
              </Button>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 10. Booking */}
      <section className="px-4 py-24 sm:px-8 sm:py-32">
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <SectionHead
              center
              eyebrow="Book a visit"
              title={<>Five short steps, <em className="italic">one fixed price.</em></>}
              lead={`Open ${site.hoursShort}. We confirm every request by text.`}
            />
            <p className="mt-4 text-center text-sm leading-relaxed text-[var(--muted)]">
              Rather talk?{' '}
              <a href={tel} className="whitespace-nowrap text-[var(--accent)] underline underline-offset-4">Call {site.phone}</a>
              <span aria-hidden className="px-2">·</span>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address)}`}
                className="underline decoration-[var(--line)] underline-offset-4 hover:text-[var(--ink)]"
              >
                {site.address}
              </a>
            </p>
          </Reveal>
          <div className="mt-12">
            <BookingFlow />
          </div>
        </div>
      </section>

      {/* 11. FAQ */}
      <section className="border-t border-[var(--line)] px-5 py-24 sm:px-8 sm:py-32">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <SectionHead eyebrow="Good to know" title={<>Questions, <em className="italic">answered.</em></>} />
            <p className="mt-6 text-[var(--muted)]">
              Something else? <a href={tel} className="text-[var(--accent)] underline underline-offset-4">Call {site.phone}</a>
            </p>
          </div>
          <div className="border-t border-[var(--line)]">
            {FAQ_ITEMS.map((f, i) => (
              <details key={f.q} name="faq" open={i === 0} className="group border-b border-[var(--line)]">
                <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span aria-hidden className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-[var(--line)] text-xl font-light transition-transform duration-300 group-open:rotate-45 motion-reduce:transition-none">+</span>
                </summary>
                <p className="max-w-2xl pb-6 leading-relaxed text-[var(--muted)]">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
