import { site } from '@/site-config';
import { HeroVideo } from './HeroVideo';
import { SERVICES } from './services';
import { Button, tel } from './ui';

/**
 * Hero (refs 5, 8): full-bleed workshop video under a 4-column hairline grid
 * with "+" at the intersections. Shop name split — first word huge and
 * upright on the left, the rest condensed italic on the right — bracket year
 * top-right, mono labels, promise + Book / Call bottom-left.
 * Phones: 2-column grid, words stacked, copy and CTAs under them.
 */
export function Hero() {
  const [first, ...rest] = site.name.split(' ');
  return (
    <section className="hero relative isolate flex min-h-[calc(100svh-6.25rem)] flex-col overflow-hidden md:min-h-[calc(100svh-8.75rem)]">
      <HeroVideo src={site.media.heroVideo} poster={site.media.heroPoster} />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(23,24,26,.55)_0%,rgba(23,24,26,.25)_40%,rgba(23,24,26,.92)_100%)]" />

      {/* Hairline grid + crosshairs */}
      <div aria-hidden className="hero-grid pointer-events-none absolute inset-0 -z-10 grid grid-cols-2 md:grid-cols-4">
        {[0, 1, 2, 3].map((i) => (
          <span key={i} className={`relative border-l border-white/10 first:border-l-0 ${i > 1 ? 'hidden md:block' : ''}`}>
            {i > 0 && (
              <>
                <i className="cross -left-[5px] top-5" />
                <i className="cross -left-[5px] bottom-5" />
              </>
            )}
          </span>
        ))}
      </div>

      <div className="relative mx-auto flex w-full max-w-[1400px] flex-1 flex-col px-4 pb-8 pt-6 sm:px-6 md:pb-10">
        {/* Top row: mono labels + bracket year */}
        <div className="hero-line order-1 grid grid-cols-2 items-start gap-4 md:grid-cols-4" style={{ '--d': '100ms' } as React.CSSProperties}>
          <p className="mono-label text-[var(--bone)]/80">
            <span className="text-[var(--accent)]">●</span> {site.area}, {site.city}
          </p>
          <p className="mono-label hidden text-[var(--bone)]/70 md:block">Bays (06)</p>
          <ul className="mono-label hidden space-y-1 text-[var(--bone)]/60 md:block">
            {SERVICES.slice(0, 6).map((s) => (
              <li key={s.id}>{s.name}</li>
            ))}
          </ul>
          <p className="display-light text-right text-[clamp(2.75rem,8vw,7.5rem)] leading-[0.8] tracking-[-0.02em] text-[var(--bone)]">
            ({site.established}—)
          </p>
        </div>

        <div className="order-3 flex-1" />

        {/* Name, split across the frame */}
        <h1 className="hero-name order-4 mt-10 uppercase text-[var(--bone)]">
          <span className="hero-line display-light block text-[clamp(5rem,24vw,15.5rem)] leading-[0.78] tracking-[-0.03em]" style={{ '--d': '200ms' } as React.CSSProperties}>
            {first}
          </span>
          <span className="hero-line display block text-right text-[clamp(3.4rem,17vw,15.5rem)] leading-[0.82] tracking-[-0.02em] md:-mt-[0.18em]" style={{ '--d': '320ms' } as React.CSSProperties}>
            {rest.join(' ')}
          </span>
          <span className="sr-only"> — {site.serviceLabel.toLowerCase()} in {site.area}</span>
        </h1>

        {/* Promise + CTAs — under the name on phones, under the top row on desktop */}
        <div className="hero-line order-5 mt-8 max-w-md md:order-2 md:mt-12 lg:max-w-lg" style={{ '--d': '450ms' } as React.CSSProperties}>
          <p className="mono-label text-[var(--accent)]">{site.eyebrow}</p>
          <p className="mt-3 text-pretty text-lg leading-snug text-[var(--bone)] sm:text-xl">{site.headline}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button href="/#book">{site.ctaOnline}</Button>
            <Button href={tel} variant="outline" icon="phone" className="tabular-nums">
              {site.phone}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
