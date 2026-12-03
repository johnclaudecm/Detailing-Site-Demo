'use client';

import { useEffect, useRef } from 'react';

const REST = { x: 0.7, y: 0.4 }; // resting spot, as a fraction of the hero
const FOLLOW = 0.12; // position catch-up per 60fps frame (~150ms trail)
const FADE = 0.08; // alpha catch-up per 60fps frame (~600ms)
const SWEEP_MS = 2400;

/**
 * Inspection-light reveal (step 6). A full-frame layer mutes the video
 * (theme.css .hero-light); a soft radial hole in its mask shows true colour
 * under a 260px "lamp" (180px below lg). Mouse/pen: the lamp trails the
 * pointer, glides back to rest on leave. Touch: one slow sweep across the
 * headline, then rest. Reduced motion: static at rest. Hero pause freezes it.
 */
export function HeroLight() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    const hero = el?.parentElement;
    if (!el || !hero) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return; // CSS defaults = static rest

    const box = () => hero.getBoundingClientRect();
    const rest = () => ({ x: box().width * REST.x, y: box().height * REST.y });
    let pos = rest();
    let target = { ...pos };
    let alpha = 0;
    const targetAlpha = 1;
    let raf = 0;
    let last = 0;
    const paused = () => hero.classList.contains('hero-paused');

    const paint = () => {
      el.style.setProperty('--x', `${pos.x.toFixed(1)}px`);
      el.style.setProperty('--y', `${pos.y.toFixed(1)}px`);
      el.style.setProperty('--a', alpha.toFixed(3));
    };
    const tick = (now: number) => {
      raf = 0;
      if (paused()) { last = 0; return; }
      // time-based easing: same feel at 60Hz, 120Hz or a dropped frame
      const f = Math.min(4, last ? (now - last) / 16.67 : 1);
      last = now;
      const k = 1 - (1 - FOLLOW) ** f;
      pos = { x: pos.x + (target.x - pos.x) * k, y: pos.y + (target.y - pos.y) * k };
      alpha += (targetAlpha - alpha) * (1 - (1 - FADE) ** f);
      paint();
      const settled = Math.abs(target.x - pos.x) < 0.3 && Math.abs(target.y - pos.y) < 0.3 && Math.abs(targetAlpha - alpha) < 0.005;
      if (settled) last = 0;
      else raf = requestAnimationFrame(tick);
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(tick); };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const r = box();
      target = { x: e.clientX - r.left, y: e.clientY - r.top };
      kick();
    };
    const onLeave = () => { target = rest(); kick(); };
    const onResize = () => { target = rest(); pos = { ...target }; paint(); };

    let sweep = 0;
    if (window.matchMedia('(hover: none)').matches) {
      // Touch: one slow sweep from the lower left, across the headline, to rest.
      alpha = 1;
      const start = performance.now();
      const ease = (t: number) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);
      const step = (now: number) => {
        if (paused()) { sweep = requestAnimationFrame(step); return; }
        const t = Math.min(1, (now - start) / SWEEP_MS);
        const { width: w, height: h } = box();
        const k = ease(t);
        pos = { x: w * (0.12 + (REST.x - 0.12) * k), y: h * (0.66 + (REST.y - 0.66) * k) };
        paint();
        if (t < 1) sweep = requestAnimationFrame(step);
      };
      sweep = requestAnimationFrame(step);
    } else {
      hero.addEventListener('pointermove', onMove);
      hero.addEventListener('pointerleave', onLeave);
      paint();
      kick(); // fade the lamp in at rest
    }
    window.addEventListener('resize', onResize);
    return () => {
      hero.removeEventListener('pointermove', onMove);
      hero.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('resize', onResize);
      cancelAnimationFrame(raf);
      cancelAnimationFrame(sweep);
    };
  }, []);

  return <div ref={ref} aria-hidden className="hero-light pointer-events-none absolute inset-0" />;
}
