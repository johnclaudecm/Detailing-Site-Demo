'use client';

import { useEffect, useRef } from 'react';

/**
 * Sticky mono chapter index (refs 3, 6). Marks the chapter whose section
 * (data-chapter="<i>") crosses the middle of the screen. xl only.
 */
export function ChapterIndex({ items }: { items: string[] }) {
  const ref = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const list = ref.current;
    if (!list) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const i = (e.target as HTMLElement).dataset.chapter;
          list.querySelectorAll('li').forEach((li) => li.classList.toggle('is-active', li.dataset.i === i));
        }
      },
      { rootMargin: '-50% 0px -50% 0px' },
    );
    document.querySelectorAll('[data-chapter]').forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  return (
    <div aria-hidden className="pointer-events-none absolute inset-y-0 left-6 z-20 hidden xl:block">
      <ol ref={ref} className="chapter-index sticky top-[45vh] space-y-1.5">
        {items.map((t, i) => (
          <li key={t} data-i={i} className="mono-label">
            <span className="tabular-nums">{String(i).padStart(2, '0')}</span> {t}
          </li>
        ))}
      </ol>
    </div>
  );
}
