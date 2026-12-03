import Link from 'next/link';
import { site } from '@/site-config';
import { Arrow, Wordmark, tel } from './ui';
import { MobileMenu } from './MobileMenu';

const NAV = [
  { href: '/services', label: 'Services' },
  { href: '/#packages', label: 'Packages' },
  { href: '/gallery', label: 'Work' },
  { href: '/about', label: 'Atelier' },
  { href: '/contact', label: 'Contact' },
];

/** Floating white nav card, inset from the edges (ref 8). */
export function Header() {
  return (
    <header className="fixed inset-x-3 top-3 z-50 sm:inset-x-5 sm:top-4">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 rounded-2xl bg-white/95 py-2 pl-5 pr-2 shadow-[0_8px_30px_rgba(23,22,19,.08)] ring-1 ring-black/5 backdrop-blur">
        <Link href="/" className="min-w-0 py-2 text-xl sm:text-2xl" aria-label={`${site.name} — home`}>
          <Wordmark />
        </Link>
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className="py-3 text-sm text-[var(--ink)] transition-colors hover:text-[var(--accent)]">
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-2">
          <a href={tel} className="hidden min-h-11 items-center rounded-full border border-[var(--line)] px-4 text-sm tabular-nums transition-colors hover:border-[var(--ink)] md:inline-flex">
            {site.phone}
          </a>
          <a
            href="/#book"
            className="group hidden min-h-11 items-center gap-3 rounded-full bg-[var(--ink)] px-5 text-sm font-medium text-[var(--cream)] transition-colors duration-300 hover:bg-[var(--accent)] sm:inline-flex"
          >
            {site.headerCta}
            <Arrow className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
          </a>
          <MobileMenu>
            {NAV.map((n) => (
              <Link key={n.href} href={n.href} className="block rounded-lg px-3 py-3 text-base hover:bg-[var(--cream)]">
                {n.label}
              </Link>
            ))}
            <a href={tel} className="mt-1 block rounded-full bg-[var(--ink)] px-3 py-3 text-center text-sm font-medium text-[var(--cream)]">
              Call {site.phone}
            </a>
          </MobileMenu>
        </div>
      </div>
    </header>
  );
}

export function Footer() {
  const h = 'text-[13px] font-semibold uppercase tracking-[0.16em] text-[var(--cream)]/60';
  return (
    <footer className="on-dark bg-[var(--ink)] text-[var(--cream)]">
      <div className="mx-auto max-w-7xl px-5 pb-10 pt-20 sm:px-8">
        <p className="font-display max-w-3xl text-balance text-4xl leading-[1.05] sm:text-6xl">
          Your car, <em className="italic text-[#9fc7b0]">under the right light.</em>
        </p>
        <div className="mt-14 grid gap-10 border-t border-white/10 pt-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className={h}>Visit</p>
            <p className="mt-3 text-sm leading-relaxed">{site.address}</p>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address)}`}
              className="mt-2 inline-flex min-h-11 items-center gap-2 text-sm text-[#9fc7b0] hover:text-white"
            >
              Get directions <Arrow />
            </a>
          </div>
          <div>
            <p className={h}>Contact</p>
            <p className="mt-2"><a href={tel} className="inline-flex min-h-11 items-center text-lg tabular-nums hover:text-[#9fc7b0]">{site.phone}</a></p>
            <p className="break-all"><a href={`mailto:${site.email}`} className="inline-flex min-h-11 items-center text-sm text-[var(--cream)]/80 hover:text-white">{site.email}</a></p>
          </div>
          <div>
            <p className={h}>Hours</p>
            <dl className="mt-3 space-y-1.5 text-sm">
              {site.hours.map((x) => (
                <div key={x.days} className="flex justify-between gap-4">
                  <dt className="text-[var(--cream)]/70">{x.days}</dt>
                  <dd>{x.time}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <p className={h}>Serving</p>
            <p className="mt-3 text-sm leading-relaxed text-[var(--cream)]/80">{site.neighbourhoods.join(' · ')}</p>
          </div>
        </div>
        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-sm text-[var(--cream)]/60">
          <p>© {new Date().getFullYear()} {site.name}. Prices in CAD + HST.</p>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-5">
            {NAV.map((n) => (
              <Link key={n.href} href={n.href} className="inline-flex min-h-11 items-center hover:text-white">{n.label}</Link>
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
    <div className="fixed inset-x-0 bottom-0 z-50 flex border-t border-[var(--line)] bg-[var(--paper)]/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden">
      <a href={tel} className="flex flex-1 items-center justify-center gap-2 py-3.5 text-base tabular-nums">
        <svg viewBox="0 0 24 24" className="h-4 w-4 text-[var(--accent)]" fill="currentColor" aria-hidden>
          <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" />
        </svg>
        <span className="whitespace-nowrap">{site.phone}</span>
      </a>
      <a href="/#book" className="flex-[1.2] bg-[var(--accent)] focus-visible:![outline-color:var(--cream)] focus-visible:![outline-offset:-5px] py-3.5 text-center text-base font-medium text-white">
        {site.stickyCta}
      </a>
    </div>
  );
}
