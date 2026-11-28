import Link from 'next/link';

/** Small shared bits for this template only: icons, shield, pill, CTA buttons. */

export function ArrowIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} className={className} aria-hidden>
      <path d="M7 17 17 7M8 7h9v9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function GemIcon({ className = 'h-7 w-7' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <path d="M16 2 28 13 16 30 4 13Z" fill="currentColor" opacity=".9" />
      <path d="M4 13h24M16 2l-5 11 5 17 5-17-5-11" fill="none" stroke="#000" strokeOpacity=".45" strokeWidth="1.2" />
    </svg>
  );
}

export function PhoneIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" />
    </svg>
  );
}

/** Our own faceted shield mark (SPEC #14) — original art, fills with currentColor. */
export function ShieldLogo({ className = 'h-10 w-10' }: { className?: string }) {
  return (
    <svg viewBox="0 0 74 98" className={className} aria-hidden>
      <path d="M37 2 72 14v32c0 24-15 40-35 50C17 86 2 70 2 46V14Z" fill="currentColor" />
      <path d="M37 2v94M2 14l35 22 35-22M2 46l35-10 35 10M37 36 18 80M37 36l19 44" fill="none" stroke="#000" strokeOpacity=".35" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M37 2 2 14l35 22Z" fill="#fff" fillOpacity=".22" />
      <path d="M37 36 2 46c0 14 6 26 16 34Z" fill="#000" fillOpacity=".18" />
      <path d="M37 36l35 10c0 14-6 26-16 34Z" fill="#fff" fillOpacity=".1" />
    </svg>
  );
}

/** Eyebrow pill with the travelling teal border arc (SPEC #1; CSS in theme.css). */
export function Pill({ children }: { children: React.ReactNode }) {
  return (
    <span className="eyebrow-pill inline-flex items-center gap-2 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-slate-100">
      <span className="text-[var(--accent)]" aria-hidden>✦</span>
      {children}
    </span>
  );
}

/**
 * Pill CTA with a hexagon icon chip (SPEC #2-4). No movement on hover, only
 * a .2s colour swap: solid teal ⇄ dark outline. tel: links get a phone icon.
 */
export function CtaButton({
  href,
  children,
  variant = 'solid',
  size = 'md',
}: {
  href: string;
  children: React.ReactNode;
  variant?: 'solid' | 'dark';
  size?: 'md' | 'sm';
}) {
  const solid = variant === 'solid';
  const sm = size === 'sm';
  return (
    <Link
      href={href}
      className={`group inline-flex items-center justify-between gap-4 rounded-full border border-[var(--accent)] font-bold uppercase tracking-wide transition-colors duration-200 ${
        sm ? 'py-1 pl-5 pr-1.5 text-[11px]' : 'py-1.5 pl-6 pr-2 text-xs sm:text-[13px]'
      } ${
        solid
          ? 'bg-[var(--accent)] text-black hover:bg-[var(--noir-card)] hover:text-white'
          : 'bg-[var(--noir-card)] text-white hover:bg-[var(--accent)] hover:text-black'
      }`}
    >
      {children}
      <span
        className={`clip-hex grid shrink-0 place-items-center transition-colors duration-200 ${sm ? 'h-8 w-9' : 'h-9 w-10'} ${
          solid
            ? 'bg-[var(--noir-card)] text-white group-hover:bg-[var(--accent)] group-hover:text-black'
            : 'bg-[var(--accent)] text-black group-hover:bg-[var(--noir-card)] group-hover:text-white'
        }`}
      >
        {href.startsWith('tel:') ? <PhoneIcon /> : <ArrowIcon />}
      </span>
    </Link>
  );
}

export function SectionTitle({
  eyebrow,
  title,
  accentWords,
  subtitle,
  center = false,
}: {
  eyebrow: string;
  title: string;
  /** leading words rendered in the accent gradient */
  accentWords?: string;
  subtitle?: string;
  center?: boolean;
}) {
  return (
    <div className={center ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      <Pill>{eyebrow}</Pill>
      <h2 className="font-display mt-5 break-words text-balance text-2xl leading-tight text-white sm:text-4xl">
        {accentWords && <span className="text-accent-grad">{accentWords} </span>}
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-base leading-relaxed text-slate-200 sm:text-lg">{subtitle}</p>
      )}
    </div>
  );
}
