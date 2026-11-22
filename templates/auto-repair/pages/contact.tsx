import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHeader } from '@site-core/components/PageHeader';
import { site } from '../site-config';

export const metadata: Metadata = {
  title: 'Contact',
  description: `${site.name} — ${site.address}. Call ${site.phone}.`,
};

const MAPS_URL = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(site.address)}`;

export default function ContactPage() {
  const tel = 'tel:' + site.phone.replace(/[^0-9+]/g, '');
  return (
    <main>
      <PageHeader
        title="Contact"
        subtitle="Call, book online, or drop by during shop hours."
      />
      <section className="px-4 py-16">
        <div className="mx-auto grid max-w-5xl gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">
              {site.name}
            </h2>
            <dl className="mt-5 space-y-4">
              <div>
                <dt className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Phone
                </dt>
                <dd className="text-xl font-bold">
                  <a href={tel} className="text-[var(--accent)]">
                    {site.phone}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Address
                </dt>
                <dd className="mt-0.5 text-slate-700">{site.address}</dd>
                <dd className="mt-1">
                  <a
                    href={MAPS_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm font-bold text-[var(--accent)] hover:underline"
                  >
                    Get directions →
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Hours
                </dt>
                <dd className="mt-1">
                  <dl className="space-y-1">
                    {site.hours.map((row) => (
                      <div key={row.days} className="flex justify-between gap-4 text-sm sm:max-w-xs">
                        <dt className="text-slate-600">{row.days}</dt>
                        <dd className="font-semibold text-slate-900">
                          {row.time}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </dd>
              </div>
              <div>
                <dt className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Email
                </dt>
                <dd className="mt-0.5">
                  <a
                    href={`mailto:${site.email}`}
                    className="text-[var(--accent)] hover:underline"
                  >
                    {site.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Service areas
                </dt>
                <dd className="mt-0.5 text-slate-700">
                  {site.neighbourhoods.join(' · ')}
                </dd>
              </div>
            </dl>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <h2 className="text-2xl font-bold text-slate-900">
              Fastest way to reach us
            </h2>
            <p className="mt-2 text-slate-600">
              Book online to lock in your slot and take $10 off — or call and
              we will pick up during shop hours.
            </p>
            <div className="mt-5 flex flex-col gap-3">
              <Link
                href="/#book"
                className="rounded-lg bg-[var(--accent)] px-6 py-4 text-center text-lg font-bold text-white"
              >
                {site.ctaOnline}
              </Link>
              <a
                href={tel}
                className="rounded-lg border border-slate-300 bg-white px-6 py-4 text-center text-lg font-bold text-slate-900 hover:border-slate-400"
              >
                📞 {site.phone}
              </a>
            </div>
            <p className="mt-4 text-sm text-slate-500">
              We reply to every booking request within 15 minutes during shop
              hours.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
