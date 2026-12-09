import type { Metadata } from 'next';
import { site } from '@/site-config';
import { PageHeader } from '../components/PageHeader';
import { QuoteForm } from '../components/QuoteForm';
import { SERVICES } from '../components/services';
import { pad } from '../components/ui';

export const metadata: Metadata = {
  title: 'Services',
  description: `Furnace repair, AC repair and installation, heat pumps, boilers, ductwork, indoor air quality and maintenance plans in ${site.area}.`,
};

export default function ServicesPage() {
  return (
    <main>
      <PageHeader
        eyebrow={`Services · ${pad(SERVICES.length)}`}
        title={<>Everything that keeps your house <span className="text-[var(--cobalt)]">comfortable.</span></>}
        subtitle="Every make and model. Every job gets a written fixed price before we start, and a real person on the phone if anything feels off afterwards."
      />
      <section className="px-5 py-10 sm:px-6 sm:py-16">
        <div className="mx-auto max-w-[1400px] divide-y divide-[var(--line)] border-y border-[var(--line)]">
          {SERVICES.map((s, i) => (
            <article key={s.id} id={s.id} className="grid scroll-mt-28 gap-6 py-12 md:grid-cols-[5rem_1fr_1fr] md:gap-10 md:py-16">
              <p className="mono text-[13px] tabular-nums text-[var(--accent-text)]">{pad(i + 1)} / {pad(SERVICES.length)}</p>
              <div>
                <h2 className="display text-[clamp(2.4rem,6vw,3.75rem)]">{s.name}</h2>
                <p className="mt-5 max-w-lg text-lg leading-relaxed text-[var(--muted)]">{s.body}</p>
                <p className="mt-6 inline-flex items-baseline gap-3 rounded-full bg-white px-4 py-2">
                  <span className="display text-xl">{s.stat}</span>
                  <span className="text-sm text-[var(--muted)]">{s.statLabel}</span>
                </p>
              </div>
              <ul className="self-end">
                {s.includes.map((x) => (
                  <li key={x} className="flex items-center gap-4 border-b border-[var(--line)] py-4">
                    <svg viewBox="0 0 20 20" className="h-4 w-4 shrink-0 text-[var(--cobalt)]" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden><path d="M4 10.5l4 4 8-9" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    {x}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
      <section id="book" className="scroll-mt-24 px-5 pb-24 pt-10 sm:px-6">
        <div className="mx-auto max-w-3xl">
          <h2 className="display mb-10 text-[clamp(2.6rem,6vw,4rem)]">Get a fixed price.</h2>
          <QuoteForm />
        </div>
      </section>
    </main>
  );
}
