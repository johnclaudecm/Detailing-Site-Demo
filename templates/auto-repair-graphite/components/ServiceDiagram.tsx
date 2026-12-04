import { site } from '@/site-config';
import { SERVICES } from './services';
import { Reveal } from './Reveal';
import { pad } from './ui';

/**
 * Service diagram (ref 10). xl+: the car photo sits in the middle of a
 * 1200×740 canvas; nine numbered cards ring it, each joined by an elbowed
 * leader line to a point on the car. Lines draw in on reveal; hovering a
 * card turns its line and dot orange. Below xl: photo on top, cards in a grid.
 */
const W = 1200;
const H = 740;
const IMG = { x: 280, y: 130, w: 640, h: 360 }; // photo box on the canvas (16:9)

const BOX: Record<string, { x: number; y: number; w: number; h: number }> = {
  L1: { x: 0, y: 110, w: 250, h: 124 },
  L2: { x: 0, y: 262, w: 250, h: 124 },
  L3: { x: 0, y: 414, w: 250, h: 124 },
  R1: { x: 950, y: 110, w: 250, h: 124 },
  R2: { x: 950, y: 262, w: 250, h: 124 },
  R3: { x: 950, y: 414, w: 250, h: 124 },
  B1: { x: 280, y: 596, w: 200, h: 136 },
  B2: { x: 500, y: 596, w: 200, h: 136 },
  B3: { x: 720, y: 596, w: 200, h: 136 },
};

function leader(slot: string, [fx, fy]: [number, number]) {
  const b = BOX[slot];
  const px = Math.round(IMG.x + fx * IMG.w);
  const py = Math.round(IMG.y + fy * IMG.h);
  if (slot[0] === 'B') {
    const cx = b.x + b.w / 2;
    return { d: `M${cx} ${b.y}V${b.y - 24}L${px} ${py}`, px, py };
  }
  const cy = b.y + b.h / 2;
  const ex = slot[0] === 'L' ? b.x + b.w : b.x;
  const kx = slot[0] === 'L' ? ex + 24 : ex - 24;
  return { d: `M${ex} ${cy}H${kx}L${px} ${py}`, px, py };
}

const pct = (n: number, of: number) => `${((n / of) * 100).toFixed(3)}%`;

const HOVER_CSS = SERVICES.map(
  (_, i) => `.diagram:has([data-s="${i}"]:is(:hover,:focus-visible)) [data-l="${i}"]{stroke:var(--accent);fill:var(--accent)}`,
).join('');

export function ServiceDiagram() {
  const car = site.media.gallery[9] || site.media.heroPoster;
  return (
    <Reveal className="diagram">
      <style>{HOVER_CSS}</style>
      {car && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={car}
          alt="Side view of a car showing where each service applies"
          loading="lazy"
          decoding="async"
          className="diagram-car w-full"
          style={{ '--x': pct(IMG.x, W), '--y': pct(IMG.y, H), '--w': pct(IMG.w, W) } as React.CSSProperties}
        />
      )}
      <svg aria-hidden viewBox={`0 0 ${W} ${H}`} className="diagram-lines">
        {SERVICES.map((s, i) => {
          const l = leader(s.slot, s.pt);
          return (
            <g key={s.id} data-l={i} className="diagram-leader" style={{ '--i': i } as React.CSSProperties}>
              <path d={l.d} pathLength={1} vectorEffect="non-scaling-stroke" fill="none" />
              <circle cx={l.px} cy={l.py} r="5" />
            </g>
          );
        })}
      </svg>
      <ol className="diagram-cards grid gap-px bg-[var(--line)] sm:grid-cols-2 lg:grid-cols-3 xl:contents">
        {SERVICES.map((s, i) => {
          const b = BOX[s.slot];
          return (
            <li
              key={s.id}
              className="diagram-card"
              style={{ '--x': pct(b.x, W), '--y': pct(b.y, H), '--w': pct(b.w, W), '--h': pct(b.h, H) } as React.CSSProperties}
            >
              <a
                href={`/services#${s.id}`}
                data-s={i}
                className="group flex h-full min-h-28 flex-col justify-between gap-3 bg-[var(--graphite-2)] p-5 transition-colors duration-200 hover:bg-[#26272b] xl:p-4"
              >
                <span className="flex items-start justify-between gap-3">
                  <span className="mono-label tabular-nums text-[var(--muted)]">{pad(i + 1)}</span>
                  <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 text-[var(--accent)] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
                    <path d="M7 17 17 7M8 7h9v9" strokeLinecap="square" />
                  </svg>
                </span>
                <span>
                  <span className="display block text-2xl leading-[0.95] xl:text-[1.35rem]">{s.name}</span>
                  <span className="mt-1.5 block text-sm leading-snug text-[var(--muted)] xl:text-[13px]">{s.short}</span>
                </span>
              </a>
            </li>
          );
        })}
      </ol>
    </Reveal>
  );
}
