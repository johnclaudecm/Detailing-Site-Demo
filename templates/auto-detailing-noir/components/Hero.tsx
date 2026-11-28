import { site } from '@/site-config';
import { CtaButton, Pill } from './ui';

/**
 * Split hero: copy on a dark panel (left), looping video full-bleed behind
 * (right on desktop, under a scrim on mobile), floating Google badge.
 */
export function Hero() {
  const words = site.headline.split(' ');
  const lead = words.slice(0, 2).join(' ');
  const rest = words.slice(2).join(' ');
  return (
    <section className="relative isolate overflow-hidden bg-black">
      {site.media.heroVideo ? (
        <video
          className="absolute inset-0 -z-20 h-full w-full object-cover opacity-70 lg:left-[38%] lg:w-[62%] lg:opacity-100"
          autoPlay
          muted
          loop
          playsInline
          poster={site.media.heroPoster}
          src={site.media.heroVideo}
        />
      ) : null}
      {/* scrim: full on mobile, left-fade on desktop */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black via-black/75 to-black/30 lg:bg-gradient-to-r lg:from-black lg:from-[38%] lg:via-black/60 lg:via-[52%] lg:to-transparent" />
      <div className="hex-bg absolute inset-y-0 left-0 -z-10 hidden w-[45%] opacity-40 [mask-image:linear-gradient(90deg,#000_40%,transparent)] lg:block" />

      <div className="mx-auto flex min-h-[78svh] max-w-7xl items-center px-4 py-16 lg:min-h-[82vh]">
        <div className="max-w-xl">
          <Pill>{site.eyebrow}</Pill>
          <h1 className="font-display mt-6 text-3xl leading-[1.15] text-white sm:text-5xl">
            <span className="text-accent-grad">{lead}</span> {rest}
          </h1>
          <p className="mt-5 max-w-md text-base leading-relaxed text-slate-300 sm:text-lg">
            {site.tagline}
          </p>
          <p className="mt-4 flex items-center gap-2 text-sm text-slate-300">
            <span className="text-amber-400" aria-hidden>★★★★★</span>
            <strong className="text-white">{site.rating.toFixed(1)}</strong>
            from {site.reviewCount.toLocaleString('en-CA')} Google reviews
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <CtaButton href="#book">{site.ctaOnline}</CtaButton>
            <CtaButton href={'tel:' + site.phone.replace(/[^0-9+]/g, '')} variant="ghost">
              Call {site.phone}
            </CtaButton>
          </div>
        </div>
      </div>

      {/* Floating vertical rating badge (desktop) */}
      <div className="absolute right-5 top-1/2 hidden -translate-y-1/2 flex-col items-center gap-3 rounded-full border border-white/15 bg-black/60 px-2.5 py-5 backdrop-blur lg:flex">
        <span className="font-display text-xs text-white [writing-mode:vertical-rl]">
          {site.rating.toFixed(1)} ★ Google
        </span>
        <span className="h-10 w-px bg-white/20" />
        <span className="text-[10px] font-bold uppercase tracking-widest text-slate-300 [writing-mode:vertical-rl]">
          {site.reviewCount} reviews
        </span>
      </div>
    </section>
  );
}
