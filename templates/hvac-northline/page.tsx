import { site } from '@/site-config';
import { Hero } from './components/Hero';
import { ServiceRoute } from './components/ServiceRoute';
import { Reviews } from './components/Reviews';
import { ServiceArea } from './components/ServiceArea';
import { BOOK, Button, SectionHead, Stars, tel } from './components/ui';

const VISIT = [
  { t: '0:00', title: 'You call or book online', body: 'A real person answers, day or night. Online, you pick a two-hour arrival window.' },
  { t: '0:20', title: 'We text who’s coming', body: 'Your technician’s name, photo and live arrival time. No waiting around all day.' },
  { t: '1:00', title: 'Fixed price, then work', body: 'We find the fault and give you one price in writing. Nothing starts until you say yes.' },
  { t: '2:30', title: 'Tested, tidied, filed', body: 'We test the system, clean up, and email you photos and the warranty.' },
];

const BADGES = [site.licence, 'EPA 608 certified technicians', 'Background-checked, uniformed techs', 'Written fixed-price quotes'];

const FAQ_ITEMS = [
  {
    q: 'Do you charge extra for nights and weekends?',
    a: `Our emergency line is open 24/7. After-hours visits carry a flat trip fee we tell you on the phone, before anyone drives over. Comfort plan members never pay it.`,
  },
  {
    q: 'How does the fixed price work?',
    a: 'Your technician diagnoses the problem, then gives you one written price for the whole job. If the job takes longer than expected, that’s on us, not you.',
  },
  {
    q: 'Should I repair or replace my furnace or AC?',
    a: 'If the repair costs more than a third of a new system and the unit is over 12–15 years old, replacing usually makes sense. We show you both numbers and let you decide. We also give free second opinions on other companies’ replacement quotes.',
  },
  {
    q: 'Do you handle heat pump rebates and tax credits?',
    a: 'Yes. We size the system to qualify, then file the utility rebate paperwork for you and give you what you need for the federal tax credit.',
  },
  {
    q: 'Which areas do you cover?',
    a: `${site.neighbourhoods.slice(0, -1).join(', ')} and ${site.neighbourhoods[site.neighbourhoods.length - 1]}, plus most of ${site.city}. Check your ZIP code above, or just call.`,
  },
];

export default function Home() {
  return (
    <main>
      <Hero />

      {/* Services in the route layout (ref 2) + how a visit works */}
      <section id="services" className="scroll-mt-24 px-5 py-24 sm:px-6 sm:py-32">
        <div className="mx-auto max-w-[1400px]">
          <SectionHead
            eyebrow="What we fix"
            title={<>Heating, cooling and the air <span className="text-[var(--cobalt)]">in between.</span></>}
            lead="Every make and model. Pick a service to see what it covers."
            className="mb-12 max-w-3xl"
          />
          <ServiceRoute />

          <div className="mt-24 sm:mt-32">
            <SectionHead eyebrow="How a visit works" title={<>From your call to a <span className="text-[var(--cobalt)]">warm house.</span></>} className="max-w-3xl" />
            <ol className="mt-10 grid gap-px overflow-hidden rounded-3xl border border-[var(--line)] bg-[var(--line)] sm:grid-cols-2 lg:grid-cols-4">
              {VISIT.map((v, i) => (
                <li key={v.t} className="bg-[var(--cream)] p-6 sm:p-7">
                  <p className="mono text-[13px] tabular-nums text-[var(--accent-text)]">{v.t} <span className="text-[var(--muted)]">· step {i + 1}</span></p>
                  <p className="display mt-4 text-2xl">{v.title}</p>
                  <p className="mt-3 leading-relaxed text-[var(--muted)]">{v.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Reviews band (ref 3) */}
      {site.reviews.length > 0 && (
        <section id="reviews" className="scroll-mt-24 overflow-hidden bg-[var(--cobalt)] px-5 py-24 text-white sm:px-6 sm:py-28">
          <div className="mx-auto max-w-[1400px]">
            <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
              <SectionHead
                tone="light"
                eyebrow="Reviews"
                title={<>{site.reviewCount.toLocaleString('en-US')} neighbors, <span className="text-[#ffb38a]">one phone number.</span></>}
                className="max-w-3xl"
              />
              {site.rating > 0 && (
                <div className="flex items-center gap-4">
                  <p className="display text-7xl leading-none">{site.rating.toFixed(1)}</p>
                  <div>
                    <Stars className="text-[#ffb38a]" />
                    <p className="mt-1 text-sm text-white/75">from {site.reviewCount.toLocaleString('en-US')} Google reviews</p>
                  </div>
                </div>
              )}
            </div>
            <ul className="mt-10 flex flex-wrap gap-2" aria-label="Credentials">
              {BADGES.map((b) => (
                <li key={b} className="flex min-h-10 items-center gap-2 rounded-full border border-white/25 px-4 text-sm">
                  <svg viewBox="0 0 20 20" className="h-4 w-4 text-[#ffb38a]" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden><path d="M4 10.5l4 4 8-9" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  {b}
                </li>
              ))}
            </ul>
            <div className="mt-12">
              <Reviews />
            </div>
          </div>
        </section>
      )}

      {/* Service area (ref 4) */}
      <section id="area" className="scroll-mt-24 px-5 py-24 sm:px-6 sm:py-32">
        <div className="mx-auto max-w-[1400px]">
          <SectionHead
            eyebrow="Service area"
            title={<>Is your house <span className="text-[var(--cobalt)]">on our route?</span></>}
            lead={`Our vans leave ${site.address.split(',')[0]} every morning. Most of ${site.area} is under 25 minutes away.`}
            className="mb-12 max-w-3xl"
          />
          <ServiceArea />
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-[var(--line)] px-5 py-24 sm:px-6 sm:py-32">
        <div className="mx-auto grid max-w-[1400px] gap-12 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <SectionHead eyebrow="Good to know" title={<>Straight <span className="text-[var(--cobalt)]">answers.</span></>} />
            <p className="mt-6 text-[var(--muted)]">
              Something else? <a href={tel} className="font-semibold text-[var(--ink)] underline underline-offset-4">Call {site.phone}</a>
            </p>
          </div>
          <div className="border-t border-[var(--line)]">
            {FAQ_ITEMS.map((f, i) => (
              <details key={f.q} name="faq" open={i === 0} className="group border-b border-[var(--line)]">
                <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-medium [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span aria-hidden className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[var(--line)] text-xl text-[var(--cobalt)] transition-transform duration-200 group-open:rotate-45 motion-reduce:transition-none">+</span>
                </summary>
                <p className="max-w-2xl pb-6 leading-relaxed text-[var(--muted)]">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA (ref 5): centred heading, one button, photo below */}
      <section id="book" className="scroll-mt-24 px-5 pt-20 sm:px-6 sm:pt-28">
        <div className="mx-auto max-w-[1400px] text-center">
          <p className="mono-label text-[var(--muted)]">{site.hoursShort}</p>
          <h2 className="display mx-auto mt-5 max-w-4xl text-balance text-[clamp(3rem,9vw,7rem)]">
            Too hot? Too cold? <span className="text-[var(--accent-text)]">Call us today.</span>
          </h2>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Button href={BOOK}>Get a fixed price</Button>
            <Button href={tel} variant="ink" icon="phone">{site.phone}</Button>
          </div>
          {site.media.gallery[3] && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={site.media.gallery[3]} alt={`A warm, comfortable living room in a home ${site.name} looks after`} loading="lazy" decoding="async" className="mx-auto mt-14 aspect-[16/9] w-full max-w-5xl rounded-t-[32px] object-cover sm:aspect-[21/9]" />
          )}
        </div>
      </section>
    </main>
  );
}
