import Link from 'next/link';

/** Small shared bits for this template only: icons, pill, CTA buttons. */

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

export function Pill({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-slate-200">
      <span className="text-[var(--accent)]">✦</span>
      {children}
    </span>
  );
}

/** Primary pill CTA with the arrow-in-circle chip. */
export function CtaButton({
  href,
  children,
  variant = 'solid',
}: {
  href: string;
  children: React.ReactNode;
  variant?: 'solid' | 'ghost';
}) {
  const solid = variant === 'solid';
  return (
    <Link
      href={href}
      className={`group inline-flex items-center justify-between gap-3 rounded-full py-2 pl-6 pr-2 text-sm font-bold uppercase tracking-wide transition ${
        solid
          ? 'bg-[var(--accent)] text-black hover:brightness-110'
          : 'border border-[var(--accent)]/70 text-white hover:bg-[var(--accent)]/10'
      }`}
    >
      {children}
      <span
        className={`grid h-9 w-9 place-items-center rounded-full transition group-hover:rotate-45 ${
          solid ? 'bg-black text-[var(--accent)]' : 'bg-[var(--accent)] text-black'
        }`}
      >
        <ArrowIcon />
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
