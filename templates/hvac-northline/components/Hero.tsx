'use client';

import { useEffect, useRef } from 'react';
import { site } from '@/site-config';
import { BOOK, Button, tel } from './ui';
import { HeroHouse } from './HeroHouse';

/**
 * Signature moment: frost → amber.
 *
 * One value drives everything: `--p` (raw 0→1) and `--e` (eased, easeInOutCubic).
 * Desktop with a fine pointer: the hero is a 230svh track with a sticky 100svh
 * stage; scroll position sets the target and a lerp (0.12/frame) chases it so the
 * shift glides instead of stepping with the wheel.
 * Touch / narrow screens: no pinning — the warm-up plays once (2.6s) when the hero
 * is in view. prefers-reduced-motion: jumps straight to the warm end state.
 *
 * Layers (back → front): frost wash + crystal texture · amber wash revealed by a
 * circular "warm front" (clip-path radius = e × 160vmax) growing from the furnace,
 * with a 1px ring riding its edge · the cutaway house (ducts draw in stages, snow and
 * icicles melt, rooms re-tint, heat pump fan turns) · live temperature callouts.
 */
const PIN = '(min-width: 1024px) and (pointer: fine)';

export function Hero() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const temps = Array.from(el.querySelectorAll<HTMLElement>('[data-from]'));
    let cur = 0;
    let target = 0;
    let raf = 0;
    let tween = 0;

    const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
    const paint = (p: number) => {
      const e = ease(p);
      el.style.setProperty('--p', p.toFixed(4));
      el.style.setProperty('--e', e.toFixed(4));
      for (const t of temps) {
        const a = Number(t.dataset.from);
        const b = Number(t.dataset.to);
        t.textContent = String(Math.round(a + (b - a) * e));
      }
    };

    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      paint(1);
      return;
    }

    const mq = matchMedia(PIN);
    const readScroll = () => {
      const r = el.getBoundingClientRect();
      const track = r.height - innerHeight;
      target = track > 0 ? Math.min(1, Math.max(0, -r.top / (track * 0.85))) : 0;
    };
    const loop = () => {
      cur += (target - cur) * 0.12;
      if (Math.abs(target - cur) < 0.0005) cur = target;
      paint(cur);
      raf = cur === target ? 0 : requestAnimationFrame(loop);
    };
    const onScroll = () => {
      readScroll();
      if (!raf) raf = requestAnimationFrame(loop);
    };

    // Touch fallback: one timed warm-up once the house is on screen.
    const play = () => {
      const t0 = performance.now() + 350;
      const step = (now: number) => {
        const p = Math.min(1, Math.max(0, (now - t0) / 2600));
        paint(p);
        if (p < 1) tween = requestAnimationFrame(step);
      };
      tween = requestAnimationFrame(step);
    };
    let io: IntersectionObserver | null = null;

    // Warm front grows from the furnace wherever the layout puts it.
    const stage = el.querySelector<HTMLElement>('.hero-stage');
    const origin = el.querySelector<SVGElement>('.hero-origin');
    const place = () => {
      if (!stage || !origin) return;
      const s = stage.getBoundingClientRect();
      const o = origin.getBoundingClientRect();
      el.style.setProperty('--fx', `${o.left + o.width / 2 - s.left}px`);
      el.style.setProperty('--fy', `${o.top + o.height / 2 - s.top}px`);
    };
    place();
    addEventListener('resize', place);

    const setup = () => {
      removeEventListener('scroll', onScroll);
      removeEventListener('resize', onScroll);
      io?.disconnect();
      cancelAnimationFrame(raf);
      cancelAnimationFrame(tween);
      raf = 0;
      if (mq.matches) {
        addEventListener('scroll', onScroll, { passive: true });
        addEventListener('resize', onScroll);
        readScroll();
        cur = target;
        paint(cur);
      } else {
        io = new IntersectionObserver(([en]) => {
          if (en.isIntersecting) {
            io?.disconnect();
            play();
          }
        }, { threshold: 0.45 });
        io.observe(el.querySelector('.hero-art') ?? el); // the house, not the headline: on phones it sits below the fold
      }
    };
    setup();
    mq.addEventListener('change', setup);
    return () => {
      removeEventListener('resize', place);
      mq.removeEventListener('change', setup);
      removeEventListener('scroll', onScroll);
      removeEventListener('resize', onScroll);
      io?.disconnect();
      cancelAnimationFrame(raf);
      cancelAnimationFrame(tween);
    };
  }, []);

  const [first, ...rest] = site.headline.split(/(?<=\.)\s+/);

  return (
    <section ref={ref} className="hero relative isolate -mt-[4.75rem]" aria-label="Introduction">
      <div className="hero-stage relative overflow-hidden">
        {/* L0 frost wash + crystal texture */}
        <div aria-hidden className="hero-frost absolute inset-0 -z-30" />
        {/* L1 amber wash inside the warm front, plus the ring on its edge */}
        <div aria-hidden className="hero-amber absolute inset-0 -z-20" />
        <div aria-hidden className="hero-front -z-10" />

        <div className="mx-auto grid h-full max-w-[1400px] items-center gap-6 px-5 pb-10 pt-28 sm:px-6 lg:grid-cols-[1fr_1.08fr] lg:gap-4 lg:pb-8 lg:pt-28">
          <div className="relative z-10 max-w-[38rem]">
            <p className="mono-label flex items-center gap-3 text-[var(--muted)]">
              <span aria-hidden className="h-px w-6 bg-current opacity-60" />
              {site.eyebrow}
            </p>
            <h1 className="display mt-5 text-[clamp(3.4rem,10.5vw,7.4rem)] leading-[0.86]">
              <span className="hero-word block">{first}</span>
              {rest.length > 0 && <span className="mt-2 block text-[0.5em] leading-[0.95] text-[var(--ink)]">{rest.join(' ')}</span>}
            </h1>
            <p className="mt-6 max-w-md text-pretty text-lg leading-relaxed text-[var(--muted)]">{site.tagline}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={BOOK}>Get a fixed price</Button>
              <Button href={tel} variant="outline" icon="phone">{site.phone}</Button>
            </div>
            <dl className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-[var(--line)] pt-6">
              {[
                ['24/7', 'A real person answers'],
                ['Same day', 'Most calls before 2 pm'],
                ['10 yr', 'Parts & labour warranty'],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="display text-2xl sm:text-3xl">{k}</dt>
                  <dd className="mt-1 text-sm leading-snug text-[var(--muted)]">{v}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="hero-art relative">
            <HeroHouse />
            {/* Live readouts (ref 1 floating callouts) */}
            <Callout className="left-[12%] top-[27%] hidden sm:block" label="Main bedroom" from={57} to={70} unit="°F" />
            <Callout className="left-[6%] top-[58%] hidden sm:block" label="Living room · supply air" from={61} to={118} unit="°F" />
            <Callout className="right-0 top-[56%] hidden sm:block" label="Heat pump · outdoor" from={14} to={14} unit="°F out" static />
            <div className="hero-thermo absolute left-0 top-0 w-36 rounded-2xl border border-[var(--line)] bg-white/80 p-3 backdrop-blur sm:top-[2%] sm:w-52 sm:p-4">
              <p className="mono-label text-[10px] text-[var(--muted)]">Whole house</p>
              <p className="display mt-1 text-3xl tabular-nums sm:text-5xl">
                <span data-from={56} data-to={70}>56</span>°
              </p>
              <span aria-hidden className="mt-2 block h-1 overflow-hidden rounded-full bg-[var(--cobalt)]/15">
                <span className="hero-bar block h-full origin-left rounded-full" />
              </span>
            </div>
          </div>
        </div>

        <p aria-hidden className="hero-hint mono-label absolute bottom-6 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-[var(--muted)] lg:flex">
          Scroll to warm the house
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 5v14M6 13l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </p>
      </div>
    </section>
  );
}

function Callout({ className, label, from, to, unit, static: still }: { className: string; label: string; from: number; to: number; unit: string; static?: boolean }) {
  return (
    <div className={`hero-callout absolute rounded-xl border border-[var(--line)] bg-white/85 px-3 py-2 shadow-[0_8px_24px_-12px_rgba(16,22,47,.35)] backdrop-blur ${className}`}>
      <p className="mono-label text-[9.5px] text-[var(--muted)] sm:text-[10px]">{label}</p>
      <p className="mt-0.5 text-sm font-semibold tabular-nums sm:text-[15px]">
        {still ? from : <span data-from={from} data-to={to}>{from}</span>}
        {unit}
      </p>
    </div>
  );
}
