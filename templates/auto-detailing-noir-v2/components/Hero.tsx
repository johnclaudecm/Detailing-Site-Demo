import { site } from '@/site-config';
import { CtaButton, Pill } from './ui';
import { HeroVideo } from './HeroVideo';
import { PACKAGES, money } from './packages';

/**
 * Split hero: copy on a dark panel (left), looping video full-bleed behind
 * (right on desktop, under a scrim on mobile), floating Google badge.
 * Height leaves room for the stats bar inside the first screen.
 */
export function Hero() {
  const words = site.headline.split(' ');
  const lead = words.slice(0, 2).join(' ');
  const rest = words.slice(2).join(' ');
  return (
    <section className="relative isolate overflow-hidden bg-black">
      {site.media.heroVideo ? (
        <HeroVideo
          src={site.media.heroVideo}
          poster={site.media.heroPoster}
          className="absolute inset-0 -z-20 h-full w-full object-cover opacity-80 brightness-125 lg:left-[36%] lg:w-[64%] lg:opacity-100"
        />
      ) : site.media.heroPoster ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={site.media.heroPoster} alt="" className="absolute inset-0 -z-20 h-full w-full object-cover opacity-80 lg:left-[36%] lg:w-[64%]" />
      ) : null}
      {/* scrim: full on mobile, left-fade on desktop */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black via-black/70 to-black/20 lg:bg-gradient-to-r lg:from-black lg:from-[36%] lg:via-black/40 lg:via-[50%] lg:to-transparent" />
      <div className="hex-bg absolute inset-y-0 left-0 -z-10 hidden w-[45%] opacity-40 [mask-image:linear-gradient(90deg,#000_40%,transparent)] lg:block" />

      <div className="mx-auto flex min-h-[66svh] max-w-7xl items-center px-4 pb-7 pt-14 lg:min-h-[68vh] lg:py-14">
        <div className="max-w-xl lg:max-w-2xl">
          <Pill>{site.eyebrow}</Pill>
          <h1 className="font-display mt-6 break-words text-balance text-[1.7rem] leading-[1.15] text-white sm:text-5xl lg:text-[3.5rem]">
            <span className="text-accent-grad lg:whitespace-nowrap">{lead}</span> {rest}
          </h1>
          <p className="mt-5 max-w-md text-base leading-relaxed text-slate-200 sm:text-lg lg:max-w-lg lg:text-xl">
            {site.tagline}
          </p>
          <p className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-slate-200 lg:text-base">
            <span>
              <strong className="text-white">From {money(PACKAGES[0].prices[0])}</strong> · fixed price
            </span>
            {/* desktop shows the rating chip instead */}
            {site.reviewCount > 0 && (
              <span className="flex items-center gap-x-2 lg:hidden">
                <span className="text-amber-400" aria-hidden>★★★★★</span>
                <strong className="text-white">{site.rating.toFixed(1)}</strong>
                from {site.reviewCount.toLocaleString('en-CA')} Google reviews
              </span>
            )}
          </p>
          <div className="mt-8 grid gap-3 sm:flex sm:flex-wrap">
            <CtaButton href="#packages">{site.ctaOnline}</CtaButton>
            <CtaButton href={'tel:' + site.phone.replace(/[^0-9+]/g, '')} variant="ghost">
              Call {site.phone}
            </CtaButton>
          </div>
          <p className="mt-4 pr-14 text-sm text-slate-300 lg:pr-0 lg:text-base">Open {site.hoursShort}</p>
        </div>
      </div>

      {/* Floating rating chip (desktop) */}
      {site.reviewCount > 0 && (
        <div className="absolute right-6 top-8 hidden items-center gap-3 rounded-full border border-[var(--accent)]/50 bg-black/70 px-5 py-2.5 backdrop-blur lg:flex">
          <span className="text-base text-amber-400" aria-hidden>★</span>
          <span className="font-display text-sm text-white">{site.rating.toFixed(1)} Google</span>
          <span className="h-4 w-px bg-[var(--accent)]/50" aria-hidden />
          <span className="text-xs font-bold uppercase tracking-widest text-slate-200">
            {site.reviewCount.toLocaleString('en-CA')} reviews
          </span>
        </div>
      )}
    </section>
  );
}
