import { site } from '@/site-config';
import { ArrowIcon, CtaButton, Pill } from './ui';
import { HeroVideo } from './HeroVideo';
import { PACKAGES, money } from './packages';

/**
 * SPEC #5: slanted-bottom row. Left = black→teal wash + hex line art with the
 * copy; right (desktop) = video clipped with a slanted left edge, a vertical
 * rating pill and a hex "scroll down" button. Phones: video under a scrim.
 */
export function Hero() {
  const words = site.headline.split(' ');
  const lead = words.slice(0, 2).join(' ');
  const rest = words.slice(2).join(' ');
  const media = 'absolute inset-0 -z-20 h-full w-full object-cover opacity-70 lg:left-auto lg:right-0 lg:w-[62%] lg:opacity-100 lg:[clip-path:polygon(10%_0,100%_0,100%_100%,0_100%)]';
  return (
    <section className="clip-slant-bottom hero-wash relative isolate overflow-hidden">
      {site.media.heroVideo ? (
        <HeroVideo src={site.media.heroVideo} poster={site.media.heroPoster} className={media} />
      ) : site.media.heroPoster ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={site.media.heroPoster} alt="" className={media} />
      ) : null}
      {/* phones: scrim over the full-bleed video */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black via-black/75 to-black/30 lg:hidden" />
      {/* hex line art fading out toward the video */}
      <div className="hex-bg hex-art absolute inset-y-0 left-0 -z-10 w-full opacity-50 [mask-image:linear-gradient(90deg,#000_30%,transparent_70%)] lg:w-[50%]" />

      <div className="mx-auto flex min-h-[70svh] max-w-7xl items-center px-4 pb-20 pt-14 lg:min-h-[78vh] lg:pb-24">
        <div className="max-w-xl lg:max-w-[46%]">
          <Pill spin>{site.eyebrow}</Pill>
          <h1 className="font-display mt-6 break-words text-balance text-[1.7rem] leading-[1.15] text-white sm:text-5xl lg:text-[2.75rem]">
            <span className="text-[var(--accent)]">{lead}</span> {rest}
          </h1>
          <p className="mt-5 text-lg text-white sm:text-xl">
            <span className="font-display text-[var(--accent)]">From {money(PACKAGES[0].prices[0])}</span> · fixed price, set before we start
          </p>
          <div className="mt-7 grid gap-3 sm:flex sm:flex-wrap">
            <CtaButton href="#packages">See prices</CtaButton>
            <CtaButton href={'tel:' + site.phone.replace(/[^0-9+]/g, '')} variant="dark">
              Call {site.phone}
            </CtaButton>
          </div>
          <p className="mt-7 max-w-md text-base leading-relaxed text-slate-200 sm:text-lg">{site.tagline}</p>
          <p className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 pr-14 text-sm text-slate-200 lg:pr-0">
            <span>
              Open {site.hoursShort}
            </span>
            {site.reviewCount > 0 && (
              <span className="flex items-center gap-x-2">
                <span className="text-amber-400" aria-hidden>★★★★★</span>
                <strong className="text-white">{site.rating.toFixed(1)}</strong>
                from {site.reviewCount.toLocaleString('en-CA')} Google reviews
              </span>
            )}
          </p>
        </div>
      </div>

      {/* Vertical rating pill + hex scroll button (desktop) */}
      <div className="absolute right-6 top-1/2 hidden -translate-y-1/2 flex-col items-center gap-4 lg:flex">
        {site.reviewCount > 0 && (
          <div
            className="flex items-center gap-3 rounded-full border border-white/10 bg-black/60 px-3 py-5 backdrop-blur [writing-mode:vertical-rl] rotate-180"
            role="img"
            aria-label={`Rated ${site.rating.toFixed(1)} out of 5 from ${site.reviewCount} Google reviews`}
          >
            <span className="font-display text-base text-white">{site.rating.toFixed(1)}</span>
            <span className="text-amber-400" aria-hidden>★★★★★</span>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-slate-100">
              {site.reviewCount.toLocaleString('en-CA')} Google reviews
            </span>
          </div>
        )}
        <a
          href="#services"
          aria-label="Scroll to services"
          className="group block"
        >
          {/* hex on the inner span: clip-path on the link would clip its focus ring */}
          <span className="clip-hex grid h-11 w-12 place-items-center bg-[var(--accent)] text-black transition-colors duration-200 group-hover:bg-white">
            <ArrowIcon className="h-4 w-4 rotate-[135deg]" />
          </span>
        </a>
      </div>
    </section>
  );
}
