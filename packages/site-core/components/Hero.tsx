type Props = {
  headline: string;
  subline: string;
  badge?: string;
  rating: number;
  reviewCount: number;
  phone: string;
  address: string;
  hours: string;
  ctaLabel: string;
  ctaHref: string;
  secondaryCtaLabel?: string;
  videoSrc?: string;
  posterSrc?: string;
};

/**
 * Homepage hero: background video (their social footage, else stock b-roll),
 * badge, H1 with neighbourhood, Google rating + review count,
 * phone/address/hours, primary + call CTAs. Mobile-first.
 */
export function Hero({
  headline,
  subline,
  badge,
  rating,
  reviewCount,
  phone,
  address,
  hours,
  ctaLabel,
  ctaHref,
  secondaryCtaLabel,
  videoSrc,
  posterSrc,
}: Props) {
  const tel = 'tel:' + phone.replace(/[^0-9+]/g, '');
  return (
    <header className="relative flex min-h-[64vh] items-end sm:min-h-[70vh] overflow-hidden bg-slate-900 text-white">
      {videoSrc ? (
        <video
          className="absolute inset-0 h-full w-full object-cover opacity-60"
          autoPlay
          muted
          loop
          playsInline
          poster={posterSrc}
          src={videoSrc}
        />
      ) : posterSrc ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          className="absolute inset-0 h-full w-full object-cover opacity-60"
          src={posterSrc}
          alt=""
        />
      ) : (
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950"
        />
      )}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 pb-12 pt-20 sm:pb-16">
        <p className="text-sm font-semibold uppercase tracking-wide text-sky-300">
          {subline}
        </p>
        <h1 className="mt-3 text-balance text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
          {headline}
        </h1>
        {badge && (
          <p className="mt-4 hidden rounded-full border border-white/30 bg-white/10 px-4 py-1.5 text-sm font-semibold sm:inline-block">
            {badge}
          </p>
        )}
        {reviewCount > 0 && (
          <p className="mt-4 text-lg">
            <span className="text-amber-400" aria-hidden>
              ★
            </span>{' '}
            {rating.toFixed(1)} · {reviewCount.toLocaleString('en-CA')} Google
            reviews
          </p>
        )}
        <dl className="mt-4 flex flex-wrap gap-x-6 gap-y-1 text-sm text-slate-200">
          <div>
            <dt className="sr-only">Phone</dt>
            <dd>
              <a href={tel} className="font-semibold">
                {phone}
              </a>
            </dd>
          </div>
          <div>
            <dt className="sr-only">Address</dt>
            <dd>{address}</dd>
          </div>
          <div>
            <dt className="sr-only">Hours</dt>
            <dd>{hours}</dd>
          </div>
        </dl>
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={ctaHref}
            className="rounded-lg bg-[var(--accent)] px-8 py-4 text-lg font-bold shadow-lg"
          >
            {ctaLabel}
          </a>
          {secondaryCtaLabel && (
            <a
              href={tel}
              className="rounded-lg border border-white/40 bg-white/10 px-8 py-4 text-lg font-bold backdrop-blur hover:bg-white/20"
            >
              {secondaryCtaLabel}
            </a>
          )}
        </div>
      </div>
    </header>
  );
}
