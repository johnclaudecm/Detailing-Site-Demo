import type { Metadata } from 'next';
import { site } from '@/site-config';
import { PageHeader } from '../components/PageHeader';
import { QuoteForm } from '../components/QuoteForm';
import { Reveal } from '../components/Reveal';
import { SERVICES } from '../components/services';
import { Label, pad } from '../components/ui';

export const metadata: Metadata = {
  title: 'Services',
  description: `Diagnostics, brakes, suspension, maintenance, tires, A/C, engine and transmission, pre-purchase inspections and hybrid service in ${site.area}.`,
};

export default function ServicesPage() {
  return (
    <main>
      <PageHeader
        eyebrow={`Services · ${pad(SERVICES.length)}`}
        title={<>Everything we fix, <span className="text-[var(--accent)]">in plain words.</span></>}
        subtitle="All makes, European and hybrid included. Every job starts on the lift, comes with photos and a written quote, and is backed for 24 months or 40,000 km."
      />
      <section className="px-4 py-10 sm:px-6 sm:py-16">
        <div className="mx-auto max-w-[1400px] divide-y divide-[var(--line)] border-b border-[var(--line)]">
          {SERVICES.map((s, i) => (
            <Reveal key={s.id}>
              <article id={s.id} className="grid scroll-mt-28 gap-6 py-12 md:grid-cols-[6rem_1fr_1fr] md:gap-10 md:py-16">
                <Label className="tabular-nums text-[var(--accent)]">{pad(i + 1)} / {pad(SERVICES.length)}</Label>
                <div>
                  <h2 className="display text-5xl sm:text-6xl">{s.name}</h2>
                  <p className="mt-5 max-w-lg text-lg leading-relaxed text-[var(--muted)]">{s.body}</p>
                </div>
                <ul className="self-end border-t border-[var(--line)] md:border-t-0">
                  {s.includes.map((x) => (
                    <li key={x} className="flex items-center gap-4 border-b border-[var(--line)] py-4">
                      <span aria-hidden className="text-[var(--accent)]">+</span>
                      {x}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
      <section id="book" className="scroll-mt-20 px-4 pb-24 pt-10 sm:px-6">
        <div className="mx-auto max-w-3xl">
          <Label className="text-[var(--accent)]">Book a repair</Label>
          <h2 className="display mb-10 mt-4 text-5xl sm:text-6xl">Tell us what it’s doing.</h2>
          <QuoteForm />
        </div>
      </section>
    </main>
  );
}
