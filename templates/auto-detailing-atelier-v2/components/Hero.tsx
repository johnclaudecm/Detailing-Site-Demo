import { site } from '@/site-config';
import { HeroVideo } from './HeroVideo';
import { Button } from './ui';

/** Full-bleed video hero, huge thin serif headline bottom-left (refs 1, 9). */
export function Hero() {
  return (
    <section className="on-dark relative isolate flex h-[100svh] min-h-[600px] items-end overflow-hidden bg-[var(--ink)] text-white">
      <HeroVideo src={site.media.heroVideo} poster={site.media.heroPoster} />
      {/* legibility: soft dark from bottom-left only, the rest of the frame stays clean */}
      <div aria-hidden className="absolute inset-0 bg-[linear-gradient(to_top,rgba(10,10,9,.85),rgba(10,10,9,.45)_60%,rgba(10,10,9,.25))] sm:bg-[linear-gradient(to_top,rgba(10,10,9,.78),rgba(10,10,9,.15)_55%,rgba(10,10,9,.25))]" />
      <div className="relative z-[1] mx-auto w-full max-w-7xl px-5 pb-36 sm:px-8 sm:pb-20">
        <p className="hero-line eyebrow text-white/85">{site.eyebrow}</p>
        <h1 className="hero-line font-display mt-5 max-w-4xl text-balance text-[2.9rem] leading-[1.02] sm:text-7xl lg:text-[6.5rem]" style={{ '--d': '120ms' } as React.CSSProperties}>
          {site.headline}
        </h1>
        <p className="hero-line mt-6 max-w-md text-base leading-relaxed text-white/85" style={{ '--d': '240ms' } as React.CSSProperties}>
          {site.tagline}
        </p>
        {site.reviewCount > 0 && (
          <p className="hero-line mt-5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-white/85" style={{ '--d': '300ms' } as React.CSSProperties}>
            <span aria-hidden className="tracking-[0.12em] text-[#e9c46a]">★★★★★</span>
            <span className="tabular-nums">{site.rating.toFixed(1)} · {site.reviewCount.toLocaleString('en-CA')} Google reviews</span>
            <span aria-hidden className="basis-full sm:hidden" />
            <span aria-hidden className="hidden text-white/40 sm:inline">·</span>
            <span>{site.licence}</span>
            <span aria-hidden className="text-white/40">·</span>
            <span>Since {site.established}</span>
          </p>
        )}
        <div className="hero-line mt-8 flex flex-wrap items-center gap-x-6 gap-y-3" style={{ '--d': '360ms' } as React.CSSProperties}>
          <Button href="#book" variant="light">{site.ctaOnline}</Button>
          <a href="#packages" className="inline-flex min-h-11 items-center text-sm text-white/90 underline decoration-white/40 underline-offset-[6px] hover:decoration-white">
            See packages & prices
          </a>
        </div>
      </div>
    </section>
  );
}
