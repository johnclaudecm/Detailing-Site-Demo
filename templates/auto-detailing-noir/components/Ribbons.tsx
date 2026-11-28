import { GemIcon } from './ui';

const TOP = ['Ceramic coating', 'Paint correction', 'Premium detailing', 'Paint protection film', 'Interior restoration'];
const BOTTOM = ['Salt & winter care', 'Headlight restoration', 'Matte PPF', 'Engine bay detail', 'Wheel & caliper coating'];

function Track({ items, dir, tone }: { items: string[]; dir: 'left' | 'right'; tone: 'accent' | 'light' }) {
  // 4 copies = two identical halves wide enough for big screens; the
  // keyframe slides exactly one half (-50%) → seamless loop.
  const loop = [...items, ...items, ...items, ...items];
  return (
    <div
      className={`flex w-max items-center ${dir === 'left' ? 'marquee-left' : 'marquee-right'}`}
      aria-hidden
    >
      {loop.map((t, i) => (
        <span key={i} className="flex items-center gap-6 px-6 py-3 sm:gap-8 sm:px-8 sm:py-4">
          <span className="font-display whitespace-nowrap text-lg sm:text-3xl">{t}</span>
          <GemIcon className={`h-6 w-6 sm:h-8 sm:w-8 ${tone === 'accent' ? 'text-black/70' : 'text-[var(--accent)]'}`} />
        </span>
      ))}
    </div>
  );
}

/**
 * Two crossed ribbons: accent strip tilts up and scrolls LEFT, light strip
 * crosses it and scrolls RIGHT. Pure CSS (theme.css), static when the user
 * prefers reduced motion.
 */
export function Ribbons() {
  return (
    <section className="relative h-52 overflow-hidden bg-black sm:h-80" aria-label="Our services">
      <div className="absolute left-[-10%] top-[24%] w-[120%] -rotate-[5deg] bg-[var(--accent)] text-black shadow-[0_10px_40px_rgba(45,212,191,0.25)]">
        <Track items={TOP} dir="left" tone="accent" />
      </div>
      <div className="absolute left-[-10%] top-[56%] w-[120%] -rotate-[2deg] bg-white text-black shadow-[0_10px_40px_rgba(0,0,0,0.6)]">
        <Track items={BOTTOM} dir="right" tone="light" />
      </div>
      <span className="sr-only">
        Services: {[...TOP, ...BOTTOM].join(', ')}
      </span>
    </section>
  );
}
