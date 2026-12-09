import { site } from '@/site-config';

export const tel = 'tel:' + site.phone.replace(/[^0-9+]/g, '');
export const sms = 'sms:' + site.phone.replace(/[^0-9+]/g, '');
export const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address)}`;
export const pad = (n: number) => String(n).padStart(2, '0');
export const BOOK = '/contact#book';

export function Arrow({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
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

export function Stars({ className = '' }: { className?: string }) {
  return (
    <span role="img" aria-label="5 out of 5 stars" className={`inline-flex gap-0.5 ${className}`}>
      {[0, 1, 2, 3, 4].map((i) => (
        <svg key={i} viewBox="0 0 20 20" className="h-4 w-4" fill="currentColor" aria-hidden>
          <path d="M10 1.5l2.6 5.3 5.9.9-4.25 4.1 1 5.8L10 14.9l-5.25 2.7 1-5.8L1.5 7.7l5.9-.9z" />
        </svg>
      ))}
    </span>
  );
}

const BTN = {
  accent: 'bg-[var(--accent)] text-[var(--ink)] hover:bg-[var(--ink)] hover:text-[var(--cream)]',
  ink: 'bg-[var(--ink)] text-[var(--cream)] hover:bg-[var(--cobalt)]',
  outline: 'border border-[var(--ink)]/20 bg-white/60 text-[var(--ink)] hover:border-[var(--ink)]',
  light: 'bg-[var(--cream)] text-[var(--ink)] hover:bg-white',
};

/** Pill button with an arrow chip (ref 1). 52px tall. */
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
  icon?: 'arrow' | 'phone' | 'none';
}) {
  return (
    <a
      href={href}
      className={`group inline-flex min-h-[3.25rem] cursor-pointer items-center justify-center gap-3 rounded-full py-1.5 pl-6 font-semibold transition-colors duration-200 ${icon === 'none' ? 'pr-6' : 'pr-1.5'} ${BTN[variant]} ${className}`}
    >
      {icon === 'phone' && <PhoneIcon className="-ml-1 h-4 w-4" />}
      <span className={icon === 'phone' ? 'pr-4' : ''}>{children}</span>
      {icon === 'arrow' && (
        <span className="grid h-10 w-10 place-items-center rounded-full bg-black/10 transition-transform duration-200 group-hover:translate-x-0.5">
          <Arrow className="h-4 w-4" />
        </span>
      )}
    </a>
  );
}

/** Mono eyebrow with a short rule in front (ref 1/2). */
export function Eyebrow({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={`mono-label flex items-center gap-3 ${className}`}>
      <span aria-hidden className="h-px w-6 bg-current opacity-60" />
      {children}
    </p>
  );
}

export function SectionHead({
  eyebrow,
  title,
  lead,
  className = '',
  tone = 'dark',
}: {
  eyebrow: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  className?: string;
  tone?: 'dark' | 'light';
}) {
  return (
    <div className={className}>
      <Eyebrow className={tone === 'dark' ? 'text-[var(--muted)]' : 'text-white/70'}>{eyebrow}</Eyebrow>
      <h2 className="display mt-5 text-balance text-[clamp(2.6rem,7vw,5.25rem)]">{title}</h2>
      {lead && <p className={`mt-5 max-w-xl text-pretty text-lg leading-relaxed ${tone === 'dark' ? 'text-[var(--muted)]' : 'text-white/80'}`}>{lead}</p>}
    </div>
  );
}

/** House mark + name. */
export function Logo({ className = '' }: { className?: string }) {
  const [first, ...rest] = site.name.split(' ');
  return (
    <span className={`flex items-center gap-2.5 ${className}`}>
      <span aria-hidden className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[var(--cobalt)] text-white">
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2">
          <path d="M4 11.5 12 5l8 6.5V19a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1z" strokeLinejoin="round" />
          <path d="M9 20v-5h6v5" stroke="var(--accent)" strokeLinejoin="round" />
        </svg>
      </span>
      <span className="flex flex-col whitespace-nowrap leading-none">
        <span className="display text-[1.4rem]">{first}</span>
        {rest.length > 0 && <span className="mono-label mt-1 text-[0.6rem] text-[var(--muted)]">{rest.join(' ')}</span>}
      </span>
    </span>
  );
}
