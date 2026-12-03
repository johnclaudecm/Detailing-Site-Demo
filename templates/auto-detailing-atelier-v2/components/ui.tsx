import { site } from '@/site-config';
import type { Service } from './packages';

export const tel = 'tel:' + site.phone.replace(/[^0-9+]/g, '');
export const sms = 'sms:' + site.phone.replace(/[^0-9+]/g, '');

/** Photo for a service (index into site.media.gallery, or a named media key). */
export const imgOf = (s: Service) => (s.img === 'compareAfter' ? site.media.compareAfter : site.media.gallery[s.img]) || site.media.heroPoster;

export function Arrow({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const BTN = {
  dark: 'bg-[var(--ink)] text-[var(--cream)] hover:bg-[var(--accent)]',
  green: 'bg-[var(--accent)] text-white hover:bg-[var(--ink)]',
  outline: 'border border-current hover:bg-[var(--ink)] hover:text-[var(--cream)] hover:border-[var(--ink)]',
  light: 'bg-[var(--cream)] text-[var(--ink)] hover:bg-white',
  outlineLight: 'border border-white/60 text-white hover:border-white hover:bg-white hover:text-[var(--ink)]',
};

/** Pill button with a trailing arrow. 44px+ tall. */
export function Button({
  href,
  children,
  variant = 'dark',
  className = '',
}: {
  href: string;
  children: React.ReactNode;
  variant?: keyof typeof BTN;
  className?: string;
}) {
  return (
    <a
      href={href}
      className={`group inline-flex min-h-12 items-center justify-center gap-3 rounded-full px-6 text-sm font-medium transition-colors duration-300 ${BTN[variant]} ${className}`}
    >
      {children}
      <Arrow className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
    </a>
  );
}

/** Eyebrow + serif title (+ optional lead / link on the right). */
export function SectionHead({
  eyebrow,
  title,
  lead,
  link,
  center = false,
}: {
  eyebrow: string;
  title: React.ReactNode;
  lead?: string;
  link?: { href: string; label: string };
  center?: boolean;
}) {
  return (
    <div className={`flex flex-col gap-6 ${center ? 'items-center text-center' : 'md:flex-row md:items-end md:justify-between'}`}>
      <div className={center ? 'max-w-2xl' : 'max-w-3xl'}>
        <p className="eyebrow text-[var(--accent)]">{eyebrow}</p>
        <h2 className="font-display mt-4 text-balance text-4xl leading-[1.05] sm:text-5xl lg:text-6xl">{title}</h2>
        {lead && <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--muted)]">{lead}</p>}
      </div>
      {link && (
        <a href={link.href} className="group inline-flex min-h-11 shrink-0 items-center gap-2 text-sm font-medium text-[var(--accent)]">
          {link.label}
          <Arrow className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
        </a>
      )}
    </div>
  );
}

export function Wordmark({ className = '' }: { className?: string }) {
  const [first, ...rest] = site.name.split(' ');
  return (
    <span className={`font-display leading-none ${className}`}>
      {first} <em className="italic text-[var(--accent)]">{rest.join(' ')}</em>
    </span>
  );
}
