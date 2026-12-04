import { site } from '@/site-config';
import { Hero } from './components/Hero';
import { ServiceDiagram } from './components/ServiceDiagram';
import { WordFill } from './components/WordFill';
import { ChapterIndex } from './components/ChapterIndex';
import { Contours } from './components/Contours';
import { QuoteForm } from './components/QuoteForm';
import { Reveal } from './components/Reveal';
import { Button, Label, SectionHead, mapUrl, tel } from './components/ui';

// Plain wordmarks of makes we service (ref 9 — text, never logos).
const MAKES = ['Toyota', 'Honda', 'Ford', 'Hyundai', 'Kia', 'Mazda', 'Subaru', 'Nissan', 'Chevrolet', 'Volkswagen', 'Audi', 'BMW', 'Mercedes-Benz', 'Volvo', 'Lexus', 'Tesla'];

const CHAPTERS = [
  {
    gear: '01',
    title: 'Inspect first',
    body: 'Every car goes up on the lift. A licensed technician checks brakes, suspension, fluids and codes properly — no guessing from the front counter.',
    spec: 'On the lift · 30–45 min',
    img: 6,
  },
  {
    gear: '02',
    title: 'Photos, then a price',
    body: 'We text you photos of what we found, with a written quote. Nothing gets replaced until you say yes. If it can wait, we tell you it can wait.',
    spec: 'Same-day quote · by text',
    img: 7,
  },
  {
    gear: '03',
    title: 'Fixed and backed',
    body: 'Quality parts, a road test before you collect, and every job covered for 24 months or 40,000 km, parts and labour. Need a lift home? The shuttle’s outside.',
    spec: '24 mo / 40,000 km warranty',
    img: 8,
  },
];

const FAQ_ITEMS = [
  {
    q: 'Do I need an appointment?',
    a: `For most repairs, yes — book online or call ${site.phone} and we’ll give you a time. Check-engine lights and brake noises can usually be looked at the same day if you drop the car off before 10 am.`,
  },
  {
    q: 'What does the warranty cover?',
    a: 'Parts and labour for 24 months or 40,000 km, whichever comes first, on every repair we do. It’s honoured at our shop and through a national network if you’re away from home.',
  },
  {
    q: 'Will servicing here void my new-car warranty?',
    a: 'No. You can have your car maintained at any licensed shop. We follow your maker’s schedule, use parts that meet its specification, and stamp and record every visit.',
  },
  {
    q: 'Do you work on European cars and hybrids?',
    a: 'Yes — all makes, including European and hybrid/EV. We have the factory-level scan tools and the training to do the job properly, not just read a code.',
  },
  {
    q: 'How does the courtesy shuttle work?',
    a: `Drop your car off and we’ll drive you to work or home anywhere in ${site.neighbourhoods.slice(0, 4).join(', ')}, then pick you up when it’s ready. Weekdays, 7:30 am to 5 pm.`,
  },
  {
    q: 'How will I know what my car needs?',
    a: 'We text you photos of the worn or broken parts with a written quote, before any work starts. Approve it by text, ask questions, or say no — no pressure either way.',
  },
];

export default function Home() {
  return (
    <main>
      <Hero />

      {/* 3. Proof strip + makes marquee (ref 9) */}
      <section aria-label="Why drivers choose us" className="border-b border-[var(--line)]">
        <dl className="mx-auto grid max-w-[1400px] grid-cols-2 lg:grid-cols-4">
          {[
            { k: `Since ${site.established}`, v: 'Family-owned, same address' },
            { k: '6 bays', v: site.licence },
            ...(site.rating ? [{ k: `${site.rating.toFixed(1)} ★ on Google`, v: `${site.reviewCount}+ Google reviews` }] : []),
            { k: site.neighbourhoods.slice(0, 2).join(' · '), v: `and ${site.neighbourhoods.length - 2} more areas` },
          ].map((c, i) => (
            <div key={c.k} className={`flex flex-col-reverse gap-2 border-[var(--line)] px-4 py-7 sm:px-6 lg:py-9 ${i % 2 ? 'border-l' : ''} ${i > 1 ? 'border-t lg:border-t-0' : ''} ${i === 2 ? 'lg:border-l' : ''}`}>
              <dd className="text-sm leading-snug text-[var(--muted)]">{c.v}</dd>
              <dt className="display text-2xl sm:text-3xl">{c.k}</dt>
            </div>
          ))}
        </dl>
        <div className="marquee-pause overflow-hidden border-t border-[var(--line)] py-5" aria-label="Makes we service">
          <div className="marquee flex w-max" style={{ '--dur': '50s' } as React.CSSProperties}>
            {[0, 1].map((k) => (
              <ul key={k} aria-hidden={k === 1 || undefined} className="flex shrink-0 items-center">
                {MAKES.map((m) => (
                  <li key={m} className="display-light px-7 text-3xl uppercase tracking-[0.02em] text-[var(--bone)]/45 sm:text-4xl">
                    {m}
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Service diagram (ref 10) */}
      <section id="services" className="scroll-mt-20 px-4 py-24 sm:px-6 sm:py-32">
        <div className="mx-auto max-w-[1200px]">
          <Reveal className="reveal flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHead
              eyebrow={`Services · 01 / ${String(9).padStart(2, '0')}`}
              title={<>Nine things we fix, <span className="text-[var(--accent)]">all under one roof.</span></>}
            />
            <p className="max-w-sm leading-relaxed text-[var(--muted)]">All makes, European and hybrid included. Tap a service for what’s involved.</p>
          </Reveal>
          <div className="mt-14">
            <ServiceDiagram />
          </div>
          <div className="mt-12 flex flex-wrap justify-center gap-3 border-t border-[var(--line)] pt-10">
            <Button href="/#book">{site.ctaOnline}</Button>
            <Button href="/services" variant="outline">All services</Button>
          </div>
        </div>
      </section>

      {/* 5–6. Word fill + three gear chapters (refs 6, 7, 3, 4) */}
      <section id="process" aria-label="How we work" className="relative scroll-mt-20">
        <ChapterIndex items={['The shop', 'Inspect', 'Photos + quote', 'Fix + warranty']} />
        <div data-chapter="0" className="mx-auto max-w-[1100px] px-4 py-28 sm:px-6 sm:py-40 xl:pl-40">
          <Label className="mb-8 text-[var(--accent)]">How we work</Label>
          <WordFill
            text={`Every car that rolls into one of our six bays gets the same treatment. We find the real fault, we text you photos of it, and we give you a price before a wrench turns. If it can wait, we tell you it can wait.`}
          />
        </div>
        {CHAPTERS.map((c, i) => (
          <Reveal key={c.gear} className="wipe relative isolate overflow-hidden border-t border-[var(--line)]">
            <div data-chapter={i + 1} className="relative flex min-h-[88svh] flex-col justify-between px-4 pb-10 pt-8 sm:px-6 lg:min-h-[94vh] lg:pb-14 xl:pl-40">
              {site.media.gallery[c.img] && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={site.media.gallery[c.img]} alt="" loading="lazy" decoding="async" className="chapter-photo photo-grade absolute inset-0 -z-20 h-full w-full object-cover" />
              )}
              <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(23,24,26,.75)_0%,rgba(23,24,26,.35)_45%,rgba(23,24,26,.9)_100%)]" />
              <div className="flex items-start justify-between gap-4">
                <Label className="text-[var(--bone)]">
                  Gear <span className="text-[var(--accent)]">{c.gear}</span>
                </Label>
                <Label className="tabular-nums text-[var(--bone)]/60">{c.gear} / 03</Label>
              </div>
              <h3 className="display my-12 text-balance text-[clamp(3.5rem,13vw,11rem)] leading-[0.85] tracking-[-0.02em]">{c.title}</h3>
              <div className="grid gap-6 border-t border-white/15 pt-6 md:grid-cols-[1fr_1.2fr] md:items-end">
                <Label className="text-[var(--accent)]">{c.spec}</Label>
                <p className="max-w-xl text-pretty text-lg leading-relaxed text-[var(--bone)]/90">{c.body}</p>
              </div>
            </div>
            <div aria-hidden className="wipe-cols"><i /><i /><i /><i /></div>
          </Reveal>
        ))}
      </section>

      {/* 7. Contour marquee band (ref 1) + statement (ref 2) */}
      <section aria-label="Our promise" className="relative isolate overflow-hidden border-y border-[var(--line)] bg-[#141517]">
        <Contours className="text-[var(--accent)]/[0.09]" />
        <div className="relative py-24 sm:py-32">
          <Label className="text-center text-[var(--muted)]">Etobicoke · est. {site.established}</Label>
          <div className="relative mt-10">
            <div aria-hidden className="space-y-1 sm:space-y-3">
              <div className="overflow-hidden">
                <div className="marquee flex w-max" style={{ '--dur': '55s' } as React.CSSProperties}>
                  {[0, 1].map((k) => (
                    <span key={k} className="display shrink-0 whitespace-nowrap pr-[0.4em] text-[clamp(3.5rem,11vw,10rem)] font-light text-[var(--accent)]">
                      Straight answers — honest prices — work you can see —
                    </span>
                  ))}
                </div>
              </div>
              <div className="overflow-hidden">
                <div className="marquee reverse flex w-max" style={{ '--dur': '65s' } as React.CSSProperties}>
                  {[0, 1].map((k) => (
                    <span key={k} className="display-light shrink-0 whitespace-nowrap pr-[0.4em] text-[clamp(3.5rem,11vw,10rem)] font-semibold uppercase leading-[0.9] text-[var(--bone)]">
                      Six bays · all makes · since {site.established} ·
                    </span>
                  ))}
                </div>
              </div>
            </div>
            {site.media.gallery[10] && (
              <figure className="absolute left-1/2 top-1/2 w-[62%] max-w-[440px] -translate-x-1/2 -translate-y-1/2 border border-[var(--line)] bg-[var(--graphite)] p-2 shadow-[0_30px_80px_rgba(0,0,0,.55)] sm:w-[38%]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={site.media.gallery[10]} alt={`A bench in the ${site.name} workshop`} loading="lazy" decoding="async" className="photo-grade aspect-[4/3] w-full object-cover" />
              </figure>
            )}
          </div>
          <Reveal className="reveal mx-auto mt-28 max-w-5xl px-4 text-center sm:mt-36 sm:px-6">
            <p className="display-light text-balance text-[clamp(2.4rem,6.4vw,5.6rem)] font-semibold uppercase leading-[0.95] tracking-[-0.01em]">
              We show you the <span className="display text-[var(--accent)]">worn part</span> before we replace it. If it can{' '}
              <span className="display text-[var(--accent)]">wait,</span> we say so. And every job is{' '}
              <span className="display text-[var(--accent)]">backed</span> for two years.
            </p>
          </Reveal>
        </div>
      </section>

      {/* 8. Reviews */}
      {site.reviews.length > 0 && (
        <section id="reviews" className="scroll-mt-20 px-4 py-24 sm:px-6 sm:py-32">
          <div className="mx-auto max-w-[1400px]">
            <Reveal className="reveal flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <SectionHead eyebrow="Reviews" title={<>What Etobicoke <span className="text-[var(--accent)]">drivers say.</span></>} />
              {site.rating > 0 && (
                <p className="mono text-sm uppercase tracking-[0.1em] text-[var(--muted)]">
                  <span className="display mr-2 align-middle text-5xl not-italic text-[var(--bone)]">{site.rating.toFixed(1)}</span>
                  ★ from {site.reviewCount}+ Google reviews
                </p>
              )}
            </Reveal>
            <div className="no-scrollbar -mx-4 mt-12 flex snap-x snap-mandatory gap-px overflow-x-auto px-4 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:bg-[var(--line)] sm:px-0 lg:grid-cols-3">
              {site.reviews.map((r, i) => (
                <Reveal key={r.name} delay={i * 90} className="reveal w-[86%] shrink-0 snap-start sm:w-auto">
                  <figure className="flex h-full flex-col justify-between gap-10 border border-[var(--line)] bg-[var(--graphite-2)] p-6 sm:border-0 sm:p-8">
                    <div>
                      <p aria-label="5 out of 5 stars" className="tracking-[0.2em] text-[var(--accent)]">★★★★★</p>
                      <blockquote className="mt-5 text-lg leading-relaxed">“{r.text}”</blockquote>
                    </div>
                    <figcaption className="flex items-end justify-between gap-4 border-t border-[var(--line)] pt-5">
                      <span>
                        <span className="block font-medium">{r.name}</span>
                        <span className="mono-label text-[var(--muted)]">{r.car}</span>
                      </span>
                      {r.service && <span className="mono-label text-right text-[var(--muted)]">{r.service}<br />{r.date}</span>}
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 9. Fleet & commercial (ref 12) */}
      <section id="fleet" className="relative isolate scroll-mt-20 overflow-hidden border-y border-[var(--line)] bg-[var(--graphite-2)]">
        {site.media.gallery[11] && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={site.media.gallery[11]} alt="" loading="lazy" decoding="async" className="photo-grade absolute inset-y-0 right-0 -z-20 h-full w-full object-cover opacity-60 md:w-[62%]" />
        )}
        <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,var(--graphite-2)_0%,var(--graphite-2)_38%,rgba(29,30,33,.55)_70%,rgba(29,30,33,.2)_100%)] max-md:bg-[linear-gradient(180deg,rgba(29,30,33,.7),var(--graphite-2))]" />
        <div className="mx-auto grid max-w-[1400px] gap-10 px-4 py-20 sm:px-6 md:grid-cols-[1.3fr_1fr] md:items-end md:py-28">
          <Reveal>
            <SectionHead
              eyebrow="Fleet & commercial"
              title={<>Vans off the road <span className="text-[var(--accent)]">cost money.</span></>}
              lead="Priority bay time, one monthly invoice and a service record for every unit. Contractors, couriers and trades across Etobicoke and Mississauga."
            />
          </Reveal>
          <Reveal delay={120} className="reveal md:justify-self-end">
            <Button href={tel} icon="phone">Talk fleet accounts</Button>
          </Reveal>
        </div>
      </section>

      {/* 10. FAQ */}
      <section className="px-4 py-24 sm:px-6 sm:py-32">
        <div className="mx-auto grid max-w-[1400px] gap-12 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <SectionHead eyebrow="Good to know" title={<>Straight <span className="text-[var(--accent)]">answers.</span></>} />
            <p className="mt-6 text-[var(--muted)]">
              Something else? <a href={tel} className="text-[var(--bone)] underline underline-offset-4">Call {site.phone}</a>
            </p>
          </div>
          <div className="border-t border-[var(--line)]">
            {FAQ_ITEMS.map((f, i) => (
              <details key={f.q} name="faq" open={i === 0} className="group border-b border-[var(--line)]">
                <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg [&::-webkit-details-marker]:hidden">
                  <span><span className="mono-label mr-4 text-[var(--muted)]">{String(i + 1).padStart(2, '0')}</span>{f.q}</span>
                  <span aria-hidden className="grid h-9 w-9 shrink-0 place-items-center border border-[var(--line)] text-xl font-light text-[var(--accent)] transition-transform duration-200 group-open:rotate-45 motion-reduce:transition-none">+</span>
                </summary>
                <p className="max-w-2xl pb-6 leading-relaxed text-[var(--muted)] sm:pl-12">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 11. Book */}
      <section id="book" className="relative isolate scroll-mt-20 overflow-hidden border-t border-[var(--line)] bg-[#141517] px-4 py-24 sm:px-6 sm:py-32">
        <Contours className="text-white/[0.035]" />
        <div className="mx-auto grid max-w-[1400px] gap-14 lg:grid-cols-[1fr_1.35fr]">
          <div>
            <SectionHead
              eyebrow="Book a repair"
              title={<>Tell us what <span className="text-[var(--accent)]">it’s doing.</span></>}
              lead="We’ll text you back within the hour during shop hours with a time — and photos and a price once it’s on the lift."
            />
            <dl className="mt-10 grid gap-6 border-t border-[var(--line)] pt-8 text-sm sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              <div>
                <dt className="mono-label text-[var(--muted)]">Call or text</dt>
                <dd className="mt-2"><a href={tel} className="display text-3xl tabular-nums hover:text-[var(--accent)]">{site.phone}</a></dd>
              </div>
              <div>
                <dt className="mono-label text-[var(--muted)]">Hours</dt>
                <dd className="mt-2 space-y-1">
                  {site.hours.map((h) => (
                    <span key={h.days} className="block"><span className="text-[var(--muted)]">{h.days}:</span> {h.time}</span>
                  ))}
                </dd>
              </div>
              <div className="sm:col-span-2 lg:col-span-1 xl:col-span-2">
                <dt className="mono-label text-[var(--muted)]">Shop</dt>
                <dd className="mt-2"><a href={mapUrl} className="underline decoration-[var(--line)] underline-offset-4 hover:text-[var(--accent)]">{site.address}</a></dd>
              </div>
            </dl>
          </div>
          <QuoteForm />
        </div>
      </section>
    </main>
  );
}
