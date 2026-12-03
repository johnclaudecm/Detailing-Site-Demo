import type { Metadata } from 'next';
import { site } from '@/site-config';
import { PageHeader } from '../components/PageHeader';
import { Arrow, Button, tel } from '../components/ui';

export const metadata: Metadata = {
  title: 'Contact',
  description: `Call, email or visit ${site.name} at ${site.address}.`,
};

export default function ContactPage() {
  const map = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address)}`;
  return (
    <main>
      <PageHeader eyebrow="Contact" title={<>Come and see <em className="italic">the bay.</em></>} subtitle="Call, text or book online — every request is confirmed by text during studio hours." />
      <section className="px-5 py-20 sm:px-8">
        <div className="mx-auto grid max-w-7xl gap-3 md:grid-cols-3">
          {[
            { label: 'Call or text', value: site.phone, href: tel },
            { label: 'Email', value: site.email, href: `mailto:${site.email}` },
            { label: 'Visit', value: site.address, href: map },
          ].map((c) => (
            <a key={c.label} href={c.href} className="group flex min-h-44 flex-col justify-between rounded-2xl bg-[var(--paper)] p-6 ring-1 ring-[var(--line)] transition-colors hover:ring-[var(--ink)]">
              <span className="eyebrow text-[var(--accent)]">{c.label}</span>
              <span className="mt-6 flex items-end justify-between gap-4">
                <span className="font-display break-words text-2xl leading-tight">{c.value}</span>
                <Arrow className="h-5 w-5 shrink-0 transition-transform group-hover:translate-x-1" />
              </span>
            </a>
          ))}
        </div>
        <div className="mx-auto mt-3 max-w-7xl rounded-2xl bg-[var(--paper)] p-6 ring-1 ring-[var(--line)]">
          <p className="eyebrow text-[var(--accent)]">Hours</p>
          <dl className="mt-5 grid gap-4 sm:grid-cols-3">
            {site.hours.map((h) => (
              <div key={h.days}>
                <dt className="text-sm text-[var(--muted)]">{h.days}</dt>
                <dd className="font-display mt-1 text-2xl">{h.time}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="mx-auto mt-3 max-w-7xl overflow-hidden rounded-2xl bg-[var(--paper)] ring-1 ring-[var(--line)]">
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 p-6">
            <div>
              <p className="eyebrow text-[var(--accent)]">Find us</p>
              <p className="mt-3 text-sm text-[var(--muted)]">{site.address}</p>
            </div>
            <a href={map} className="group inline-flex min-h-11 items-center gap-2 text-sm font-medium text-[var(--accent)]">
              Get directions <Arrow className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
          <iframe
            title={`Map to ${site.name}`}
            src={`https://maps.google.com/maps?q=${encodeURIComponent(site.address)}&z=15&output=embed`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="block h-80 w-full border-0 grayscale-[.35] sm:h-[28rem]"
          />
        </div>
        <div className="mt-14 flex justify-center">
          <Button href="/#book">{site.ctaOnline}</Button>
        </div>
      </section>
    </main>
  );
}
