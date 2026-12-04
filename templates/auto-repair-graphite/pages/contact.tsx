import type { Metadata } from 'next';
import { site } from '@/site-config';
import { PageHeader } from '../components/PageHeader';
import { QuoteForm } from '../components/QuoteForm';
import { Arrow, Label, mapUrl, tel } from '../components/ui';

export const metadata: Metadata = {
  title: 'Contact',
  description: `Call, text or visit ${site.name} at ${site.address}.`,
};

export default function ContactPage() {
  return (
    <main>
      <PageHeader eyebrow="Contact" title={<>Bring it <span className="text-[var(--accent)]">in.</span></>} subtitle={`Call, text or book online. Open ${site.hoursShort}.`} />
      <section className="px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto grid max-w-[1400px] gap-px bg-[var(--line)] md:grid-cols-3">
          {[
            { label: 'Call or text', value: site.phone, href: tel },
            { label: 'Email', value: site.email, href: `mailto:${site.email}` },
            { label: 'Visit', value: site.address, href: mapUrl },
          ].map((c) => (
            <a key={c.label} href={c.href} className="group flex min-h-44 flex-col justify-between bg-[var(--graphite-2)] p-6 transition-colors hover:bg-[#26272b]">
              <Label className="text-[var(--accent)]">{c.label}</Label>
              <span className="mt-6 flex items-end justify-between gap-4">
                <span className="break-words text-xl leading-snug sm:text-2xl">{c.value}</span>
                <Arrow className="h-5 w-5 shrink-0 text-[var(--accent)] transition-transform group-hover:translate-x-1" />
              </span>
            </a>
          ))}
        </div>
        <div className="mx-auto mt-px grid max-w-[1400px] gap-px bg-[var(--line)] lg:grid-cols-[1fr_1.4fr]">
          <div className="bg-[var(--graphite-2)] p-6">
            <Label className="text-[var(--accent)]">Hours</Label>
            <dl className="mt-5 space-y-4">
              {site.hours.map((h) => (
                <div key={h.days} className="flex justify-between gap-4 border-b border-[var(--line)] pb-4">
                  <dt className="text-[var(--muted)]">{h.days}</dt>
                  <dd className="tabular-nums">{h.time}</dd>
                </div>
              ))}
            </dl>
          </div>
          <iframe
            title={`Map to ${site.name}`}
            src={`https://maps.google.com/maps?q=${encodeURIComponent(site.address)}&z=15&output=embed`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="block h-80 w-full border-0 bg-[var(--graphite-2)] grayscale invert-[.9] hue-rotate-180 sm:h-[26rem]"
          />
        </div>
      </section>
      <section id="book" className="scroll-mt-20 px-4 pb-24 sm:px-6">
        <div className="mx-auto max-w-3xl">
          <h2 className="display mb-10 text-5xl sm:text-6xl">Book a repair</h2>
          <QuoteForm />
        </div>
      </section>
    </main>
  );
}
