/**
 * Original flat cutaway house for the hero. Every moving part reads the hero's
 * `--e` (eased 0→1) from theme.css: rooms re-tint, ducts draw in stages
 * (`--a` start, `--b` span), snow and icicles melt, the furnace lights, the fan turns.
 */
const CRYSTAL = 'M0 -6V6M-5.2 -3 5.2 3M-5.2 3 5.2 -3';

function Frost({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  const pts = [
    [0.22, 0.3], [0.62, 0.22], [0.4, 0.62], [0.8, 0.7], [0.12, 0.78],
  ];
  return (
    <g className="frost">
      <rect x={x} y={y} width={w} height={h} rx={3} fill="#fff" opacity={0.55} />
      {pts.map(([px, py], i) => (
        <path key={i} d={CRYSTAL} transform={`translate(${x + px * w} ${y + py * h}) scale(${i % 2 ? 0.8 : 1.15})`} stroke="#fff" strokeWidth={1.6} strokeLinecap="round" />
      ))}
    </g>
  );
}

function Duct({ d, a, b }: { d: string; a: number; b: number }) {
  return (
    <>
      <path d={d} className="duct-cold" />
      <path d={d} pathLength={1} className="duct-warm" style={{ '--a': a, '--b': b } as React.CSSProperties} />
    </>
  );
}

function Wave({ x, y, a }: { x: number; y: number; a: number }) {
  return (
    <path
      d={`M${x - 10} ${y} q5 -7 10 0 t10 0 M${x - 10} ${y - 10} q5 -7 10 0 t10 0`}
      className="wave"
      style={{ '--a': a } as React.CSSProperties}
    />
  );
}

export function HeroHouse() {
  return (
    <svg viewBox="0 0 640 560" className="hero-house block h-auto w-full" role="img" aria-label="Cutaway of a house warming up: the furnace lights, heat runs through the ducts and every room goes from cold to warm.">
      <defs>
        <radialGradient id="earth" cx="50%" cy="0%" r="70%">
          <stop offset="0" stopColor="#E3D9C8" />
          <stop offset="0.7" stopColor="#E3D9C8" stopOpacity="0.85" />
          <stop offset="1" stopColor="#E3D9C8" stopOpacity="0" />
        </radialGradient>
      </defs>
      {/* ground + basement */}
      <rect x="0" y="452" width="640" height="108" fill="url(#earth)" />
      <rect x="112" y="462" width="396" height="86" rx="2" className="room" />
      <path d="M0 452 q30 -10 58 -2 t50 0 V458 H0z M516 452 q34 -12 64 -3 t60 1 V458 H516z" className="snow" />

      {/* rooms */}
      <polygon points="122,202 310,86 498,202" className="room room-attic" />
      <rect x="110" y="210" width="198" height="116" className="room" />
      <rect x="312" y="210" width="198" height="116" className="room" />
      <rect x="110" y="336" width="250" height="118" className="room" />
      <rect x="364" y="336" width="146" height="118" className="room" />

      {/* back-wall windows with frost */}
      <rect x="138" y="232" width="78" height="58" rx="3" className="window" />
      <Frost x={138} y={232} w={78} h={58} />
      <rect x="404" y="232" width="74" height="58" rx="3" className="window" />
      <Frost x={404} y={232} w={74} h={58} />
      <rect x="138" y="360" width="98" height="62" rx="3" className="window" />
      <Frost x={138} y={360} w={98} h={62} />

      {/* furniture */}
      <rect x="214" y="292" width="86" height="30" rx="5" className="furn" />
      <rect x="220" y="284" width="26" height="12" rx="4" fill="#fff" />
      <rect x="330" y="296" width="86" height="6" rx="2" fill="var(--ink)" />
      <rect x="336" y="302" width="4" height="22" fill="var(--ink)" />
      <rect x="406" y="302" width="4" height="22" fill="var(--ink)" />
      <rect x="252" y="414" width="92" height="34" rx="8" className="furn" />
      <rect x="380" y="410" width="118" height="44" rx="2" className="furn furn-2" />
      <circle cx="298" cy="384" r="10" fill="#fff" stroke="var(--ink)" strokeWidth="3" />
      <path d="M292 386 a6 6 0 0 1 12 0" fill="none" className="thermo-arc" strokeWidth="2.5" strokeLinecap="round" />

      {/* ducts — base first, warm overlay draws on top */}
      <Duct d="M612 446 H534 V505 H206" a={0} b={0.22} />
      <Duct d="M174 474 V468 H352" a={0.14} b={0.2} />
      <Duct d="M240 468 V454" a={0.3} b={0.08} />
      <Duct d="M352 468 H440 V454" a={0.32} b={0.14} />
      <Duct d="M352 468 V330" a={0.38} b={0.22} />
      <Duct d="M352 330 H200" a={0.58} b={0.2} />
      <Duct d="M352 330 H446" a={0.6} b={0.18} />
      {[[240, 452], [440, 452], [200, 326], [446, 326]].map(([x, y]) => (
        <rect key={`${x}-${y}`} x={x - 12} y={y - 4} width="24" height="6" rx="2" fill="var(--ink)" />
      ))}
      <Wave x={240} y={440} a={0.5} />
      <Wave x={440} y={440} a={0.56} />
      <Wave x={200} y={314} a={0.8} />
      <Wave x={446} y={314} a={0.82} />

      {/* furnace + water heater */}
      <rect x="146" y="474" width="56" height="68" rx="5" className="appliance hero-origin" />
      <rect x="160" y="512" width="28" height="18" rx="3" fill="var(--ink)" />
      <path d="M174 528 c-7 -4 -5 -10 0 -14 c1 4 4 5 4 9 c0 3 -2 5 -4 5z" className="flame" />
      <rect x="216" y="486" width="34" height="56" rx="14" className="appliance" />

      {/* structure */}
      <rect x="104" y="204" width="412" height="256" fill="none" stroke="var(--ink)" strokeWidth="7" />
      <path d="M104 331 H516 M104 459 H516" stroke="var(--ink)" strokeWidth="9" />
      <path d="M310 206 V328 M362 334 V456" stroke="var(--ink)" strokeWidth="5" />
      <rect x="420" y="96" width="34" height="74" fill="var(--ink)" />
      <path d="M78 208 L310 58 L542 208 L530 216 L310 74 L90 216 Z" fill="var(--ink)" />
      <g className="smoke">
        <circle cx="437" cy="80" r="7" />
        <circle cx="446" cy="62" r="9" />
        <circle cx="440" cy="40" r="11" />
      </g>

      {/* snow cap + icicles */}
      <path d="M80 204 L310 56 L540 204" className="snow-cap" />
      <g className="icicles">
        {[96, 112, 126, 144, 476, 492, 510, 526].map((x, i) => (
          <path key={x} d={`M${x - 4} 214 L${x + 4} 214 L${x} ${226 + (i % 3) * 6} Z`} />
        ))}
      </g>

      {/* outdoor heat pump */}
      <rect x="552" y="396" width="72" height="56" rx="6" className="appliance" />
      <circle cx="588" cy="424" r="20" fill="none" stroke="var(--ink)" strokeWidth="2.5" />
      <g className="fan">
        <path d="M588 424 L588 408 M588 424 L602 432 M588 424 L574 432" stroke="var(--ink)" strokeWidth="5" strokeLinecap="round" />
        <circle cx="588" cy="424" r="3.5" fill="var(--ink)" />
      </g>
      <rect x="552" y="392" width="72" height="6" rx="3" className="snow" />
    </svg>
  );
}
