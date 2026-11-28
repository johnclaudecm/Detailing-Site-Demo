import type { Metadata } from 'next';
import { site } from '@/site-config';
import { PageHeader } from '../components/PageHeader';
import { CtaButton } from '../components/ui';

export const metadata: Metadata = {
  title: 'Contact',
  description: `Call, email or visit ${site.name} at ${site.address}.`,
};

export default function ContactPage() {
  const tel = 'tel:' + site.phone.replace(/[^0-9+]/g, '');
  const map = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address)}`;
  return (
    <main className="bg-black">
      <PageHeader eyebrow="Get in touch" title="Contact the studio" subtitle="Call, text or book online — we confirm every booking within 15 minutes during studio hours." />
      <section className="px-4 py-20">
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-3">
          {[
            { label: 'Call or text', value: site.phone, href: tel },
            { label: 'Email', value: site.email, href: `mailto:${site.email}` },
            { label: 'Visit', value: site.address, href: map },
          ].map((c) => (
            <a
              key={c.label}
              href={c.href}
              className="rounded-md border border-white/15 bg-[var(--noir-card)] p-6 transition-colors duration-200 hover:border-[var(--accent)]"
            >
              <p className="font-display text-xs text-[var(--accent)]">{c.label}</p>
              <p className="mt-3 break-words text-lg font-bold text-white">{c.value}</p>
            </a>
          ))}
        </div>
        <div className="mx-auto mt-6 max-w-7xl rounded-md border border-white/10 bg-[var(--noir-card)] p-6">
          <p className="font-display text-xs text-[var(--accent)]">Hours</p>
          <dl className="mt-4 grid gap-3 sm:grid-cols-3">
            {site.hours.map((h) => (
              <div key={h.days}>
                <dt className="text-sm text-slate-300">{h.days}</dt>
                <dd className="font-bold text-white">{h.time}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="mt-12 flex justify-center">
          <CtaButton href="/#book">{site.ctaOnline}</CtaButton>
        </div>
      </section>
    </main>
  );
}
