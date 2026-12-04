import { site } from '@/site-config';

export const tel = 'tel:' + site.phone.replace(/[^0-9+]/g, '');
export const sms = 'sms:' + site.phone.replace(/[^0-9+]/g, '');
export const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address)}`;
export const pad = (n: number) => String(n).padStart(2, '0');

export function Arrow({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="square" />
    </svg>
  );
}

export function PhoneIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" />
    </svg>
  );
}

const BTN = {
  accent: 'bg-[var(--accent)] text-[var(--graphite)] hover:bg-[var(--bone)]',
  outline: 'border border-[var(--bone)]/40 text-[var(--bone)] hover:border-[var(--bone)] hover:bg-[var(--bone)] hover:text-[var(--graphite)]',
};

/** Square-cornered button with "+" ticks at the corners (ref 3). 48px tall. */
export function Button({
  href,
  children,
  variant = 'accent',
  className = '',
  icon = 'arrow',
}: {
  href: string;
  children: React.ReactNode;
  variant?: keyof typeof BTN;
  className?: string;
  icon?: 'arrow' | 'phone';
}) {
  return (
    <a
      href={href}
      className={`btn group relative inline-flex min-h-12 items-center justify-center gap-3 px-6 mono text-[13px] font-medium uppercase tracking-[0.12em] transition-colors duration-200 ${BTN[variant]} ${className}`}
    >
      {icon === 'phone' && <PhoneIcon className="h-4 w-4" />}
      {children}
      {icon === 'arrow' && <Arrow className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />}
    </a>
  );
}

/** Mono label: `01 / 09`, `GEAR 02`, eyebrows. */
export function Label({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <p className={`mono-label ${className}`}>{children}</p>;
}

/** Mono eyebrow + condensed italic caps title (+ optional lead). */
export function SectionHead({
  eyebrow,
  title,
  lead,
  className = '',
}: {
  eyebrow: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <Label className="text-[var(--accent)]">{eyebrow}</Label>
      <h2 className="display mt-4 text-balance text-5xl sm:text-6xl lg:text-7xl">{title}</h2>
      {lead && <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--muted)] sm:text-lg">{lead}</p>}
    </div>
  );
}

/** Wordmark: first word upright, rest italic in the accent. */
export function Wordmark({ className = '' }: { className?: string }) {
  const [first, ...rest] = site.name.split(' ');
  return (
    <span className={`display whitespace-nowrap leading-none ${className}`}>
      {first} <span className="text-[var(--accent)]">{rest.join(' ')}</span>
    </span>
  );
}
