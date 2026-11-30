import Link from 'next/link';
import { site } from '@/site-config';

/** Small shared bits for this template only: icons, shield, pill, CTA buttons. */

export function ArrowIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} className={className} aria-hidden>
      <path d="M7 17 17 7M8 7h9v9" strokeLinecap="round" strokeLinejoin="round" />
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

export function CheckIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className={className} aria-hidden>
      <circle cx="12" cy="12" r="9" />
      <path d="m8 12.5 2.5 2.5L16 9.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Decorative teal hexagons that overlap a panel seam (SPEC #11). */
export function HexCluster({ className = '' }: { className?: string }) {
  return (
    <div className={`pointer-events-none flex flex-col items-center ${className}`} aria-hidden>
      <span className="clip-hex block h-14 w-16 bg-[var(--accent)]/70" />
      <span className="clip-hex -mt-1 ml-14 block h-14 w-16 bg-[var(--accent)]/35" />
      <span className="clip-hex -mt-1 block h-14 w-16 border border-[var(--accent)] bg-black/40" />
    </div>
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
export function Pill({ children, spin = false }: { children: React.ReactNode; spin?: boolean }) {
  return (
    <span className={`eyebrow-pill${spin ? ' spin' : ''} inline-flex items-center gap-2 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-slate-100`}>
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
  onClick,
}: {
  /** link target; ignored when onClick is given (renders a <button>) */
  href?: string;
  onClick?: () => void;
  children: React.ReactNode;
  variant?: 'solid' | 'dark';
  size?: 'md' | 'sm';
}) {
  const solid = variant === 'solid';
  const sm = size === 'sm';
  const className = `group inline-flex items-center justify-between gap-4 rounded-full border border-[var(--accent)] font-bold uppercase tracking-wide transition-colors duration-200 ${
        sm ? 'py-1 pl-5 pr-1.5 text-xs' : 'py-1.5 pl-6 pr-2 text-xs sm:text-[13px]'
      } ${
        solid
          ? 'bg-[var(--accent)] text-black hover:bg-[var(--noir-card)] hover:text-white'
          : 'bg-[var(--noir-card)] text-white hover:bg-[var(--accent)] hover:text-black'
      }`;
  const inner = (
    <>
      {children}
      <span
        className={`clip-hex grid shrink-0 place-items-center transition-colors duration-200 h-9 w-10 ${
          solid
            ? 'bg-[var(--noir-card)] text-white group-hover:bg-[var(--accent)] group-hover:text-black'
            : 'bg-[var(--accent)] text-black group-hover:bg-[var(--noir-card)] group-hover:text-white'
        }`}
      >
        {href?.startsWith('tel:') ? <PhoneIcon /> : <ArrowIcon />}
      </span>
    </>
  );
  return onClick ? (
    <button type="button" onClick={onClick} className={className}>{inner}</button>
  ) : (
    <Link href={href ?? '#'} className={className}>{inner}</Link>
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
  /** leading words rendered in accent teal */
  accentWords?: string;
  subtitle?: string;
  center?: boolean;
}) {
  return (
    <div className={center ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      <Pill>{eyebrow}</Pill>
      <h2 className="font-display mt-5 break-words text-balance text-2xl leading-tight text-white sm:text-4xl">
        {accentWords && <span className="text-[var(--accent)]">{accentWords} </span>}
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-base leading-relaxed text-slate-200 sm:text-lg">{subtitle}</p>
      )}
    </div>
  );
}

const SOCIAL_ICONS: Record<string, string> = {
  facebook: 'M14 8h3V4h-3a4 4 0 0 0-4 4v2H8v4h2v8h4v-8h3l1-4h-4V8.5a.5.5 0 0 1 .5-.5Z',
  instagram:
    'M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4Zm5 5a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm0 2a2 2 0 1 1 0 4 2 2 0 0 1 0-4Zm5-3.5a1 1 0 1 0 0 2 1 1 0 0 0 0-2Z',
  tiktok: 'M14 3h3a4 4 0 0 0 4 4v3a7 7 0 0 1-4-1.3V15a6 6 0 1 1-6-6v3a3 3 0 1 0 3 3Z',
  youtube: 'M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4a2.5 2.5 0 0 0-1.8 1.8C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8ZM10 15V9l5 3Z',
};

/** SPEC #15: flat-top hex social buttons that lift 8px on hover. Empty links are skipped. */
export function SocialHexRow({ className = '' }: { className?: string }) {
  const links = Object.entries(site.social as Record<string, string>).filter(([, url]) => url);
  if (!links.length) return null;
  return (
    <ul className={`flex flex-wrap ${className}`}>
      {links.map(([name, url]) => (
        <li key={name}>
          <a
            href={url}
            aria-label={`${site.name} on ${name}`}
            className="grid h-11 w-11 place-items-center transition-transform duration-200 ease-out motion-safe:hover:-translate-y-2"
          >
            <span className="clip-hex grid h-[30px] w-[35px] place-items-center bg-[var(--accent)] text-black">
            {SOCIAL_ICONS[name] ? (
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="currentColor" aria-hidden>
                <path d={SOCIAL_ICONS[name]} fillRule="evenodd" />
              </svg>
            ) : (
              <span className="text-[10px] font-bold uppercase" aria-hidden>{name[0]}</span>
            )}
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
