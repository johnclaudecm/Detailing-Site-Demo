'use client';

import { SectionHeading } from '@site-core/components/SectionHeading';
import { SERVICES, bookService } from './services';

/** Services grid with starting prices (CAD + HST); each card books itself. */
export function ServiceCards() {
  return (
    <section id="services" className="scroll-mt-20 px-4 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="What we fix"
          title="Services & starting prices"
          subtitle="All prices in CAD plus HST. You approve the final quote before any work begins."
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.filter((s) => s.card !== false).map((service) => (
            <article
              key={service.id}
              className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="text-lg font-bold text-slate-900">
                  {service.name}
                </h3>
                <span className="whitespace-nowrap text-sm font-bold text-[var(--accent)]">
                  {service.price}
                </span>
              </div>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                {service.description}
              </p>
              <button
                type="button"
                onClick={() => bookService(service.id)}
                className="mt-4 self-start rounded-lg border border-[var(--accent)] px-4 py-2 text-sm font-bold text-[var(--accent)] hover:bg-[var(--accent)] hover:text-white"
              >
                Book {service.name.toLowerCase()} →
              </button>
            </article>
          ))}
        </div>
        <p className="mt-6 text-sm text-slate-500">
          Prices are starting points — final pricing depends on your vehicle.
        </p>
      </div>
    </section>
  );
}
