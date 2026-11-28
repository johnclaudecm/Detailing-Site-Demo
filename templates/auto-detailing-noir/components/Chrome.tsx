import Link from 'next/link';
import { site } from '@/site-config';
import { ArrowIcon } from './ui';
import { MobileMenu } from './MobileMenu';
import { MotionToggle } from './motion';

const NAV = [
  { href: '/services', label: 'Services' },
  { href: '/#packages', label: 'Pricing' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

const tel = () => 'tel:' + site.phone.replace(/[^0-9+]/g, '');

function Logo() {
  return (
    <Link href="/" className="flex min-w-0 items-center gap-3">
      <span className="font-display grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-[var(--accent)]/60 bg-[var(--accent)]/10 text-sm text-[var(--accent)]">
        {site.logo}
      </span>
      <span className="min-w-0 leading-tight">
        <span className="font-display block max-w-[12rem] text-sm text-white line-clamp-2 sm:max-w-none sm:line-clamp-none sm:text-base">{site.name}</span>
        <span className="block text-xs font-bold uppercase tracking-[0.25em] text-slate-300">
          {site.serviceLabel}
        </span>
      </span>
    </Link>
  );
}

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3">
        <Logo />
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {NAV.map((n, i) => (
            <span key={n.href} className="flex items-center">
              {i > 0 && <span className="px-2 text-[var(--accent)]/60">/</span>}
              <Link
                href={n.href}
                className="text-xs font-bold uppercase tracking-widest text-slate-200 transition hover:text-[var(--accent)]"
              >
                {n.label}
              </Link>
            </span>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-2">
          <Link
            href="/#book"
            className="glow-pulse group hidden items-center gap-3 rounded-full bg-[var(--accent)] py-1.5 pl-5 pr-1.5 text-xs font-bold uppercase tracking-wide text-black sm:inline-flex"
          >
            {site.headerCta}
            <span className="grid h-8 w-8 place-items-center rounded-full bg-black text-[var(--accent)] transition group-hover:rotate-45">
              <ArrowIcon />
            </span>
          </Link>
          <MobileMenu>
              {NAV.map((n) => (
                <Link
                  key={n.href}
                  href={n.href}
                  className="block rounded-lg px-3 py-3 text-sm font-bold uppercase tracking-wider text-slate-100 hover:bg-white/5"
                >
                  {n.label}
                </Link>
              ))}
              <a href={tel()} className="mt-1 block rounded-lg bg-[var(--accent)] px-3 py-3 text-center text-sm font-bold text-black">
                Call {site.phone}
              </a>
          </MobileMenu>
        </div>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="hex-bg border-t border-white/10">
      <div className="bg-gradient-to-b from-black/90 to-black/70">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Logo />
            <p className="mt-4 text-sm leading-relaxed text-slate-300">{site.tagline}</p>
          </div>
          <div>
            <h3 className="font-display text-xs text-[var(--accent)]">Explore</h3>
            <ul className="mt-3 text-sm text-slate-300">
              {NAV.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="inline-block py-2.5 hover:text-white">{n.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-display text-xs text-[var(--accent)]">Hours</h3>
            <dl className="mt-4 space-y-2 text-sm">
              {site.hours.map((h) => (
                <div key={h.days} className="flex justify-between gap-4">
                  <dt className="text-slate-300">{h.days}</dt>
                  <dd className="font-semibold text-white">{h.time}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <h3 className="font-display text-xs text-[var(--accent)]">Contact</h3>
            <ul className="mt-4 space-y-2 text-sm text-slate-300">
              <li><a href={tel()} className="font-bold text-white">{site.phone}</a></li>
              <li><a href={`mailto:${site.email}`} className="hover:text-white">{site.email}</a></li>
              <li>{site.address}</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 px-4 py-3">
            <p className="py-2 text-xs text-slate-300">
              © {new Date().getFullYear()} {site.name}. All prices in CAD + HST.
            </p>
            <MotionToggle />
          </div>
        </div>
      </div>
    </footer>
  );
}

/** Fixed bottom bar on phones: call + book (mobile-first hard rule). */
export function StickyCallBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 flex border-t border-white/10 bg-black/90 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden">
      <a href={tel()} className="flex-1 py-3.5 text-center text-base font-semibold text-white">
        <svg viewBox="0 0 24 24" className="mr-2 inline h-4 w-4 -translate-y-px text-[var(--accent)]" fill="currentColor" aria-hidden>
          <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" />
        </svg>
        <span className="whitespace-nowrap">{site.phone}</span>
      </a>
      <a href="/#book" className="flex-[1.3] bg-[var(--accent)] py-3.5 text-center text-base font-bold text-black">
        {site.stickyCta}
      </a>
    </div>
  );
}
