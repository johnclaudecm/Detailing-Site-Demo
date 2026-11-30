import { ShieldLogo } from './ui';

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
        <span key={i} className="flex h-14 items-center gap-6 px-5 sm:h-[92px] sm:gap-8 sm:px-7">
          <span className="font-display whitespace-nowrap text-base sm:text-2xl">{t}</span>
          <ShieldLogo className={`h-6 w-5 sm:h-9 sm:w-7 ${tone === 'accent' ? 'text-black/75' : 'text-[var(--accent)]'}`} />
        </span>
      ))}
    </div>
  );
}

/**
 * SPEC #9: two 92px tapes in a -3deg wrapper, teal (on top) scrolls left,
 * white scrolls right, 28 s per loop. Pure CSS; static under reduced motion.
 */
/** `decorative`: a repeat copy — hidden from screen readers so the list isn't read twice. */
export function Ribbons({ decorative = false }: { decorative?: boolean }) {
  return (
    <section aria-hidden={decorative || undefined} className="relative h-32 overflow-hidden bg-black sm:h-48">
      <div className="absolute inset-x-[-10%] top-1/2 -translate-y-1/2 -rotate-3 [--marquee-speed:45s] sm:[--marquee-speed:28s]">
        <div className="relative z-[2] bg-[var(--accent)] text-black">
          <Track items={TOP} dir="left" tone="accent" />
        </div>
        <div className="relative z-[1] -mt-2 rotate-[2.5deg] bg-white text-black sm:-mt-3">
          <Track items={BOTTOM} dir="right" tone="light" />
        </div>
      </div>
      {!decorative && (
        <span className="sr-only">
          Services: {[...TOP, ...BOTTOM].join(', ')}
        </span>
      )}
    </section>
  );
}
