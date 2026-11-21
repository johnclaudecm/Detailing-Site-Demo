type Props = {
  headline: string;
  subline: string;
  rating: number;
  reviewCount: number;
  phone: string;
  address: string;
  hours: string;
  ctaLabel: string;
  ctaHref: string;
  videoSrc?: string;
  posterSrc?: string;
};

/**
 * Homepage hero: background video (their social footage, else stock b-roll),
 * H1 with neighbourhood, Google rating + review count, phone/address/hours,
 * primary CTA. Mobile-first.
 */
export function Hero({
  headline,
  subline,
  rating,
  reviewCount,
  phone,
  address,
  hours,
  ctaLabel,
  ctaHref,
  videoSrc,
  posterSrc,
}: Props) {
  return (
    <header className="relative min-h-[85vh] flex items-end overflow-hidden bg-slate-900 text-white">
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
      ) : null}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 pb-24 pt-20">
        <p className="text-sm font-semibold uppercase tracking-wide text-sky-300">
          {subline}
        </p>
        <h1 className="mt-3 text-4xl font-bold leading-tight sm:text-5xl">
          {headline}
        </h1>
        {reviewCount > 0 && (
          <p className="mt-4 text-lg">
            <span className="text-amber-400">★</span> {rating.toFixed(1)} ·{' '}
            {reviewCount.toLocaleString('en-CA')} Google reviews
          </p>
        )}
        <dl className="mt-4 flex flex-wrap gap-x-6 gap-y-1 text-sm text-slate-200">
          <div>
            <dt className="sr-only">Phone</dt>
            <dd>
              <a href={'tel:' + phone.replace(/[^0-9+]/g, '')} className="font-semibold">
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
        <a
          href={ctaHref}
          className="mt-6 inline-block rounded-lg bg-[var(--accent)] px-8 py-4 text-lg font-bold shadow-lg"
        >
          {ctaLabel}
        </a>
      </div>
    </header>
  );
}
