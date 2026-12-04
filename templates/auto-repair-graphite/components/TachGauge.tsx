'use client';

import { useEffect, useRef } from 'react';

/**
 * Signature effect: a 64px rev counter fixed bottom-right. The needle sweeps
 * 0 → 8k RPM with page scroll through a light spring (~150 ms lag, a hair of
 * overshoot). The last 15% of the dial is the redline; it lights when the
 * #book section is on screen. Phones (<768px): gauge hidden, a 2px accent
 * line across the top shows progress instead. Reduced motion: the needle
 * jumps straight to position. No glow, no pulse.
 */

const SWEEP = 270; // degrees, 0 rpm at -135°, 8k at +135°
const START = -135;
const RED = 0.85; // redline starts at 85% of the dial

/** Point on the dial (viewBox 0 0 100 100, centre 50/50) at fraction f, radius r. */
function pt(f: number, r: number) {
  const a = ((START + f * SWEEP - 90) * Math.PI) / 180;
  return [50 + r * Math.cos(a), 50 + r * Math.sin(a)].map((n) => +n.toFixed(2));
}

const TICKS = Array.from({ length: 17 }, (_, i) => {
  const major = i % 2 === 0;
  const [x1, y1] = pt(i / 16, major ? 35 : 38);
  const [x2, y2] = pt(i / 16, 43);
  return { x1, y1, x2, y2, major, red: i / 16 >= RED };
});
const [rx1, ry1] = pt(RED, 43);
const [rx2, ry2] = pt(1, 43);
const REDLINE = `M${rx1} ${ry1} A43 43 0 0 1 ${rx2} ${ry2}`;

export function TachGauge() {
  const needle = useRef<SVGGElement>(null);
  const gauge = useRef<HTMLDivElement>(null);
  const line = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let target = 0;
    let pos = 0;
    let vel = 0;
    let raf = 0;
    let last = 0;
    // Spring: stiffness 260, damping ratio 0.75 → settles in ~0.3 s, visible lag ~150 ms.
    const K = 260;
    const C = 2 * 0.75 * Math.sqrt(K);

    const draw = (p: number) => {
      needle.current?.setAttribute('transform', `rotate(${(START + p * SWEEP).toFixed(2)} 50 50)`);
    };

    const step = (t: number) => {
      const dt = Math.min(0.032, (t - (last || t)) / 1000) || 0.016;
      last = t;
      vel += (K * (target - pos) - C * vel) * dt;
      pos += vel * dt;
      draw(Math.max(-0.02, Math.min(1.02, pos)));
      if (Math.abs(target - pos) > 0.0005 || Math.abs(vel) > 0.0005) raf = requestAnimationFrame(step);
      else {
        pos = target;
        vel = 0;
        draw(pos);
        raf = 0;
        last = 0;
      }
    };

    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      target = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      line.current?.style.setProperty('transform', `scaleX(${target.toFixed(4)})`);
      if (reduce) return draw(target);
      if (!raf) raf = requestAnimationFrame(step);
    };

    // Redline lights while the booking section is on screen.
    const book = document.getElementById('book');
    const io = book
      ? new IntersectionObserver(([e]) => gauge.current?.classList.toggle('is-redline', e.isIntersecting), { threshold: 0.2 })
      : null;
    if (book) io?.observe(book);

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(raf);
      io?.disconnect();
    };
  }, []);

  return (
    <>
      <div ref={line} aria-hidden className="tach-line md:hidden" />
      <div ref={gauge} aria-hidden className="tach hidden md:block">
        <svg viewBox="0 0 100 100" className="h-full w-full">
          <circle cx="50" cy="50" r="48" className="tach-face" />
          <path d={REDLINE} className="tach-red" />
          {TICKS.map((t, i) => (
            <line key={i} {...{ x1: t.x1, y1: t.y1, x2: t.x2, y2: t.y2 }} className={t.red ? 'tach-tick-red' : 'tach-tick'} strokeWidth={t.major ? 2.4 : 1.2} />
          ))}
          <text x="50" y="76" textAnchor="middle" className="tach-text">RPM</text>
          <g ref={needle} transform={`rotate(${START} 50 50)`}>
            <line x1="50" y1="56" x2="50" y2="13" className="tach-needle" />
          </g>
          <circle cx="50" cy="50" r="4.5" className="tach-hub" />
        </svg>
      </div>
    </>
  );
}
