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
        <div className="mt-14 flex justify-center">
          <Button href="/#book">{site.ctaOnline}</Button>
        </div>
      </section>
    </main>
  );
}
