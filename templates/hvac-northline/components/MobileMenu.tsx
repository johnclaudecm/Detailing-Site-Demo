'use client';

import { useEffect, useRef } from 'react';

/**
 * <details> menu that still works without JS, and with JS closes after a
 * link is tapped, on an outside tap, or on Escape.
 */
export function MobileMenu({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const close = (e: Event) => {
      const d = ref.current;
      if (!d?.open) return;
      if (e instanceof KeyboardEvent ? e.key === 'Escape' : !d.contains(e.target as Node)) d.open = false;
    };
    document.addEventListener('pointerdown', close);
    document.addEventListener('keydown', close);
    return () => {
      document.removeEventListener('pointerdown', close);
      document.removeEventListener('keydown', close);
    };
  }, []);

  return (
    <details ref={ref} className="relative lg:hidden">
      <summary className="grid h-12 w-12 cursor-pointer list-none place-items-center rounded-full border border-[var(--line)] bg-white text-[var(--ink)] [&::-webkit-details-marker]:hidden">
        <span className="sr-only">Menu</span>
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
          <path d="M4 8h16M4 16h16" strokeLinecap="round" />
        </svg>
      </summary>
      <nav
        className="absolute right-0 mt-2 w-72 border border-[var(--line)] rounded-2xl bg-[var(--cream)] p-2 shadow-[0_24px_60px_-20px_rgba(16,22,47,.45)]"
        aria-label="Mobile"
        onClick={(e) => {
          if ((e.target as HTMLElement).closest('a') && ref.current) ref.current.open = false;
        }}
      >
        {children}
      </nav>
    </details>
  );
}
