'use client';

import { useEffect, useState } from 'react';

// One page-wide motion switch (WCAG 2.2.2): html.motion-paused stops the
// ribbons + marquee (theme.css) and HeroVideo pauses. Remembered per visitor.
const KEY = 'noir-motion-paused';
const EVT = 'noir:motion';

export function setMotionPaused(paused: boolean) {
  document.documentElement.classList.toggle('motion-paused', paused);
  try {
    localStorage.setItem(KEY, paused ? '1' : '');
  } catch {} // private mode → just not remembered
  window.dispatchEvent(new Event(EVT));
}

export function useMotionPaused() {
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    try {
      if (localStorage.getItem(KEY) === '1') document.documentElement.classList.add('motion-paused');
    } catch {}
    const sync = () => setPaused(document.documentElement.classList.contains('motion-paused'));
    sync();
    window.addEventListener(EVT, sync);
    return () => window.removeEventListener(EVT, sync);
  }, []);
  return paused;
}

/** Small text toggle for the footer — same switch as the hero button. */
export function MotionToggle() {
  const paused = useMotionPaused();
  return (
    <button
      type="button"
      onClick={() => setMotionPaused(!paused)}
      aria-pressed={paused}
      className="min-h-11 text-xs font-semibold text-slate-300 underline-offset-4 hover:text-white hover:underline"
    >
      {paused ? 'Play page motion' : 'Pause page motion'}
    </button>
  );
}
