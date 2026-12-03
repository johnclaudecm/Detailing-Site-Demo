import type { Metadata } from 'next';
import { site } from '@/site-config';
import { PageHeader } from '../components/PageHeader';
import { PackageCards } from '../components/PackageCards';
import { BookingFlow } from '../components/BookingFlow';
import { Reveal } from '../components/Reveal';
import { SERVICES, priceLabel } from '../components/packages';
import { imgOf } from '../components/ui';

export const metadata: Metadata = {
  title: 'Services & prices',
  description: `Paint correction, ceramic coating, PPF and interior restoration in ${site.area}. Fixed prices in CAD + HST.`,
};

export default function ServicesPage() {
  return (
    <main>
      <PageHeader
        eyebrow="Services & prices"
        title={<>Everything we do, <em className="italic">priced up front.</em></>}
        subtitle={`One car at a time in our ${site.area} studio. Every price is fixed and approved before we begin.`}
      />
      <section className="px-5 py-20 sm:px-8">
        <div className="mx-auto grid max-w-7xl gap-16">
          {SERVICES.map((s, i) => (
            <Reveal key={s.id}>
              <article id={s.id} className="grid scroll-mt-28 items-center gap-8 md:grid-cols-2 md:gap-16">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={imgOf(s)} alt={s.name} loading="lazy" decoding="async" className={`photo-grade aspect-[4/3] w-full rounded-2xl object-cover ${i % 2 ? 'md:order-2' : ''}`} />
                <div>
                  <p className="text-xs tabular-nums text-[var(--accent)]">{String(i + 1).padStart(2, '0')} · {s.time}</p>
                  <h2 className="font-display mt-3 text-4xl sm:text-5xl">{s.name}</h2>
                  <p className="mt-4 max-w-md leading-relaxed text-[var(--muted)]">{s.line}</p>
                  <dl className="mt-6 max-w-md divide-y divide-[var(--line)] border-y border-[var(--line)] text-sm">
                    {s.options.map((o) => (
                      <div key={o.id} className="flex justify-between py-3">
                        <dt>{o.label}</dt>
                        <dd className="tabular-nums">{priceLabel(o)} + HST</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="px-5 pb-24 sm:px-8">
        <div className="mx-auto max-w-7xl"><PackageCards /></div>
        <div className="mx-auto mt-20 max-w-3xl"><BookingFlow /></div>
      </section>
    </main>
  );
}
