type Props = {
  ctaLabel: string;
  ctaHref: string;
  phone: string;
};

/**
 * Seasonal Toronto band: winter salt recovery package (Nov–Apr) plus the
 * spring post-winter reset. Full-width dark band, two offers side by side.
 */
export function SeasonalCTA({ ctaLabel, ctaHref, phone }: Props) {
  const tel = 'tel:' + phone.replace(/[^0-9+]/g, '');
  return (
    <section className="bg-slate-900 px-4 py-14 text-white sm:py-16">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-2">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-teal-300">
            Featured · November to April
          </p>
          <h2 className="mt-2 text-3xl font-bold sm:text-4xl">
            Winter salt recovery package
          </h2>
          <ul className="mt-4 grid gap-2 text-slate-300">
            <li>✓ Road-salt &amp; brine removal from paint and trim</li>
            <li>✓ Interior salt-stain extraction + carpet shampoo</li>
            <li>✓ Undercarriage &amp; wheel-well rinse</li>
            <li>✓ Sealant top-up to lock in protection — flat $189 + HST</li>
          </ul>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a
              href={ctaHref}
              className="rounded-lg bg-[var(--accent)] px-7 py-3.5 text-center font-bold shadow-lg"
            >
              {ctaLabel}
            </a>
            <a
              href={tel}
              className="rounded-lg border border-white/40 px-7 py-3.5 text-center font-bold hover:bg-white/10"
            >
              {phone}
            </a>
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/5 p-6 sm:p-8">
          <p className="text-xs font-bold uppercase tracking-widest text-teal-300">
            Featured · March to May
          </p>
          <h2 className="mt-2 text-3xl font-bold">Post-winter reset</h2>
          <p className="mt-4 text-slate-300">
            Winter is over — but the salt it left behind keeps eating your
            paint. The post-winter reset decontaminates the paint, pulls
            salt out of the carpet and lays down a fresh sealant for spring.
          </p>
          <ul className="mt-4 grid gap-2 text-slate-300 sm:grid-cols-2">
            <li>✓ Paint decontamination</li>
            <li>✓ Interior salt removal</li>
            <li>✓ Fresh sealant</li>
            <li>✓ Trim &amp; wheel revival</li>
          </ul>
          <a
            href={ctaHref}
            className="mt-6 inline-block rounded-lg bg-[var(--accent)] px-7 py-3.5 font-bold shadow-lg"
          >
            Book the reset
          </a>
        </div>
      </div>
    </section>
  );
}
