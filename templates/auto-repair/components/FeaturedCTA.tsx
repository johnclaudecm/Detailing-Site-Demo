'use client';

import { bookService } from './services';

type Props = {
  ctaLabel: string;
  phone: string;
};

/**
 * Featured seasonal CTA band — winter tire changeover + storage (Nov–Apr).
 * Full-width dark band so it stands out from the white sections.
 */
export function FeaturedCTA({ ctaLabel, phone }: Props) {
  const tel = 'tel:' + phone.replace(/[^0-9+]/g, '');
  return (
    <section className="bg-slate-900 px-4 py-14 text-white sm:py-16">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-sky-300">
            Featured · November to April
          </p>
          <h2 className="mt-2 text-3xl font-bold sm:text-4xl">
            Winter tire changeover & storage
          </h2>
          <ul className="mt-4 grid gap-2 text-slate-300 sm:grid-cols-2">
            <li>✓ Changeover from $79.99 + HST</li>
            <li>✓ Mounting & balancing included</li>
            <li>✓ Seasonal storage — no garage? We hold your tires</li>
            <li>✓ Free rotation next season</li>
          </ul>
        </div>
        <div className="flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col">
          <button
            type="button"
            onClick={() => bookService('winter')}
            className="rounded-lg bg-[var(--accent)] px-8 py-4 text-center text-lg font-bold shadow-lg"
          >
            {ctaLabel}
          </button>
          <a
            href={tel}
            className="rounded-lg border border-white/40 px-8 py-4 text-center text-lg font-bold hover:bg-white/10"
          >
            {phone}
          </a>
        </div>
      </div>
    </section>
  );
}
