/**
 * Faint topographic contour lines for the dark bands (ref 1). Generated
 * once at build time from a few wobbly ring families — deterministic, no
 * image request. Sits absolutely behind its parent's content.
 */
const FAMILIES: { cx: number; cy: number; r: number; seed: number }[] = [
  { cx: 180, cy: 620, r: 70, seed: 1.3 },
  { cx: 980, cy: 170, r: 60, seed: 2.7 },
  { cx: 1320, cy: 700, r: 50, seed: 4.1 },
];

function ring(cx: number, cy: number, r: number, s: number) {
  const N = 60;
  let d = '';
  for (let i = 0; i <= N; i++) {
    const a = (i / N) * Math.PI * 2;
    const k = 1 + 0.16 * Math.sin(3 * a + s) + 0.08 * Math.sin(5 * a + s * 2.3) + 0.05 * Math.cos(2 * a - s);
    d += `${i ? 'L' : 'M'}${Math.round(cx + r * k * Math.cos(a))} ${Math.round(cy + r * k * 0.72 * Math.sin(a))}`;
  }
  return d + 'Z';
}

const PATHS = FAMILIES.flatMap((f) => Array.from({ length: 8 }, (_, i) => ring(f.cx, f.cy, f.r * (1 + i * 0.62), f.seed + i * 0.35)));

export function Contours({ className = '' }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" className={`pointer-events-none absolute inset-0 -z-10 h-full w-full ${className}`}>
      <g fill="none" stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke">
        {PATHS.map((d, i) => (
          <path key={i} d={d} vectorEffect="non-scaling-stroke" />
        ))}
      </g>
    </svg>
  );
}
