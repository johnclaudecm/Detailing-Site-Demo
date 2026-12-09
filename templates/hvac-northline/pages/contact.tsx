import type { Metadata } from 'next';
import { site } from '@/site-config';
import { PageHeader } from '../components/PageHeader';
import { QuoteForm } from '../components/QuoteForm';
import { Arrow, mapUrl, tel } from '../components/ui';

export const metadata: Metadata = {
  title: 'Contact',
  description: `Call, text or book a visit with ${site.name} at ${site.address}. 24/7 emergency line.`,
};

export default function ContactPage() {
  return (
    <main>
      <PageHeader eyebrow="Contact" title={<>Book a visit or <span className="text-[var(--cobalt)]">just call.</span></>} subtitle={`${site.hoursShort}. Real people answer the emergency line all night.`} />
      <section className="px-5 py-14 sm:px-6 sm:py-20">
        <div className="mx-auto grid max-w-[1400px] gap-3 md:grid-cols-3">
          {[
            { label: '24/7 phone', value: site.phone, href: tel },
            { label: 'Email', value: site.email, href: `mailto:${site.email}` },
            { label: 'Shop', value: site.address, href: mapUrl },
          ].map((c) => (
            <a key={c.label} href={c.href} className="group flex min-h-40 flex-col justify-between rounded-3xl border border-[var(--line)] bg-white p-6 transition-colors duration-200 hover:border-[var(--cobalt)]">
              <p className="mono-label text-[var(--muted)]">{c.label}</p>
              <span className="mt-6 flex items-end justify-between gap-4">
                <span className="break-words text-xl font-medium leading-snug sm:text-2xl">{c.value}</span>
                <Arrow className="h-5 w-5 shrink-0 text-[var(--cobalt)] transition-transform group-hover:translate-x-1" />
              </span>
            </a>
          ))}
        </div>
        <div className="mx-auto mt-3 grid max-w-[1400px] gap-3 lg:grid-cols-[1fr_1.4fr]">
          <div className="rounded-3xl border border-[var(--line)] bg-white p-6">
            <p className="mono-label text-[var(--muted)]">Hours</p>
            <dl className="mt-5 space-y-4">
              {site.hours.map((h) => (
                <div key={h.days} className="flex justify-between gap-4 border-b border-[var(--line)] pb-4">
                  <dt className="text-[var(--muted)]">{h.days}</dt>
                  <dd className="text-right font-medium tabular-nums">{h.time}</dd>
                </div>
              ))}
            </dl>
          </div>
          <iframe
            title={`Map to ${site.name}`}
            src={`https://maps.google.com/maps?q=${encodeURIComponent(site.address)}&z=14&output=embed`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="block h-80 w-full rounded-3xl border-0 bg-white sm:h-[26rem]"
          />
        </div>
      </section>
      <section id="book" className="scroll-mt-24 px-5 pb-24 sm:px-6">
        <div className="mx-auto max-w-3xl">
          <h2 className="display mb-10 text-[clamp(2.6rem,6vw,4rem)]">Book a visit</h2>
          <QuoteForm />
        </div>
      </section>
    </main>
  );
}
