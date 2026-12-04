import Link from 'next/link';
import { site } from '@/site-config';
import { SERVICES } from './services';
import { MobileMenu } from './MobileMenu';
import { Arrow, PhoneIcon, Wordmark, mapUrl, tel } from './ui';
import { Contours } from './Contours';

const NAV = [
  { href: '/services', label: 'Services' },
  { href: '/#process', label: 'How we work' },
  { href: '/#fleet', label: 'Fleet' },
  { href: '/gallery', label: 'Shop' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

/** Utility bar (ref 11): address · hours left, phone right. md+ only — phones get the call bar. */
export function UtilityBar() {
  return (
    <div className="hidden border-b border-[var(--line)] bg-[#111214] md:block">
      <div className="mx-auto flex h-9 max-w-[1400px] items-center justify-between gap-6 px-6 mono text-[12px] uppercase tracking-[0.1em] text-[var(--muted)]">
        <p className="truncate">
          <a href={mapUrl} className="hover:text-[var(--bone)]">{site.address}</a>
          <span aria-hidden className="px-3 text-[var(--accent)]">+</span>
          {site.hoursShort}
        </p>
        <a href={tel} className="flex shrink-0 items-center gap-2 text-[var(--bone)] hover:text-[var(--accent)]">
          <PhoneIcon className="h-3.5 w-3.5 text-[var(--accent)]" />
          <span className="tabular-nums">{site.phone}</span>
        </a>
      </div>
    </div>
  );
}

/** Sticky logo + nav + one solid CTA. */
export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-[var(--line)] bg-[var(--graphite)]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between gap-4 px-4 sm:px-6 md:h-[4.5rem]">
        <Link href="/" className="min-w-0 py-2 text-[1.65rem] uppercase sm:text-3xl" aria-label={`${site.name} — home`}>
          <Wordmark />
        </Link>
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className="nav-link px-3 py-3 mono text-[12px] uppercase tracking-[0.12em] text-[var(--bone)]/85 hover:text-[var(--bone)]">
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-2">
          <a
            href="/#book"
            className="group hidden min-h-11 items-center gap-3 bg-[var(--accent)] px-5 mono text-[12px] font-medium uppercase tracking-[0.12em] text-[var(--graphite)] transition-colors duration-200 hover:bg-[var(--bone)] sm:inline-flex"
          >
            {site.headerCta}
            <Arrow className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </a>
          <MobileMenu>
            {NAV.map((n) => (
              <Link key={n.href} href={n.href} className="block px-3 py-3 mono text-[13px] uppercase tracking-[0.12em] hover:bg-white/5">
                {n.label}
              </Link>
            ))}
            <a href="/#book" className="mt-2 block bg-[var(--accent)] px-3 py-3 text-center mono text-[13px] font-medium uppercase tracking-[0.12em] text-[var(--graphite)]">
              {site.ctaOnline}
            </a>
          </MobileMenu>
        </div>
      </div>
    </header>
  );
}

/** Services ticker under the header (ref 11). */
export function Ticker() {
  const items = SERVICES.map((s) => s.name);
  const row = (hidden?: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {items.map((t) => (
        <li key={t} className="flex items-center whitespace-nowrap">
          <span className="px-5">{t}</span>
          <span aria-hidden className="text-[var(--accent)]">+</span>
        </li>
      ))}
    </ul>
  );
  return (
    <div className="overflow-hidden border-b border-[var(--line)] bg-[var(--graphite-2)] mono text-[11px] uppercase tracking-[0.14em] text-[var(--muted)]">
      <div className="marquee flex h-9 w-max items-center" style={{ '--dur': '60s' } as React.CSSProperties}>
        {row()}
        {row(true)}
      </div>
    </div>
  );
}

export function Footer() {
  const h = 'mono-label text-[var(--muted)]';
  return (
    <footer className="relative isolate overflow-hidden border-t border-[var(--line)] bg-[#111214] text-[var(--bone)]">
      <Contours className="text-white/[0.04]" />
      <div className="mx-auto max-w-[1400px] px-5 pb-10 pt-20 sm:px-6">
        <p className="display max-w-4xl text-balance text-5xl sm:text-7xl">
          Straight answers. <span className="text-[var(--accent)]">Fixed right.</span>
        </p>
        <div className="mt-14 grid gap-10 border-t border-[var(--line)] pt-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className={h}>Visit</p>
            <p className="mt-3 text-sm leading-relaxed">{site.address}</p>
            <a href={mapUrl} className="mt-1 inline-flex min-h-11 items-center gap-2 text-sm text-[var(--accent)] hover:text-[var(--bone)]">
              Get directions <Arrow />
            </a>
          </div>
          <div>
            <p className={h}>Contact</p>
            <p className="mt-2"><a href={tel} className="inline-flex min-h-11 items-center text-xl tabular-nums hover:text-[var(--accent)]">{site.phone}</a></p>
            <p className="break-all"><a href={`mailto:${site.email}`} className="inline-flex min-h-11 items-center text-sm text-[var(--muted)] hover:text-[var(--bone)]">{site.email}</a></p>
          </div>
          <div>
            <p className={h}>Hours</p>
            <dl className="mt-3 space-y-1.5 text-sm">
              {site.hours.map((x) => (
                <div key={x.days} className="flex justify-between gap-4">
                  <dt className="text-[var(--muted)]">{x.days}</dt>
                  <dd className="tabular-nums">{x.time}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <p className={h}>Serving</p>
            <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">{site.neighbourhoods.join(' · ')}</p>
          </div>
        </div>
        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--line)] pt-6 mono text-[12px] md:pr-24 uppercase tracking-[0.1em] text-[var(--muted)]">
          <p>© {new Date().getFullYear()} {site.name} · {site.licence}</p>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-5">
            {NAV.map((n) => (
              <Link key={n.href} href={n.href} className="inline-flex min-h-11 items-center hover:text-[var(--bone)]">{n.label}</Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}

/** Fixed bottom bar on phones: call + book (mobile-first hard rule). */
export function StickyCallBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 flex border-t border-[var(--line)] bg-[var(--graphite)]/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden">
      <a href={tel} className="flex flex-1 items-center justify-center gap-2 py-3.5 text-base tabular-nums text-[var(--bone)]">
        <PhoneIcon className="h-4 w-4 text-[var(--accent)]" />
        <span className="whitespace-nowrap">Call</span>
      </a>
      <a href="/#book" className="flex-[1.4] bg-[var(--accent)] py-3.5 text-center mono text-[13px] font-medium uppercase leading-6 tracking-[0.12em] text-[var(--graphite)] focus-visible:![outline-color:var(--graphite)] focus-visible:![outline-offset:-5px]">
        {site.stickyCta}
      </a>
    </div>
  );
}
