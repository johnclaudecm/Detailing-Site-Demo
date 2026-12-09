import Link from 'next/link';
import { site } from '@/site-config';
import { MobileMenu } from './MobileMenu';
import { Arrow, BOOK, Logo, PhoneIcon, mapUrl, tel } from './ui';

const NAV = [
  { href: '/services', label: 'Services' },
  { href: '/#area', label: 'Service area' },
  { href: '/#reviews', label: 'Reviews' },
  { href: '/gallery', label: 'Our work' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

/** Offer strip (ref 1 top bar). Static, md+ only — phones get the call bar. */
export function OfferBar() {
  return (
    <div className="hidden bg-[var(--ink)] text-[13px] text-white/75 md:block">
      <div className="mx-auto flex h-9 max-w-[1400px] items-center justify-between gap-6 px-6">
        <ul className="flex min-w-0 items-center gap-6 truncate">
          {['Fixed price before we start', 'Free second opinion on any replacement quote', 'Heat pump rebate paperwork done for you'].map((t) => (
            <li key={t} className="flex items-center gap-2 whitespace-nowrap">
              <span aria-hidden className="h-1 w-1 rounded-full bg-[var(--accent)]" />
              {t}
            </li>
          ))}
        </ul>
        <a href={tel} className="flex shrink-0 items-center gap-2 font-medium text-white hover:text-[var(--accent)]">
          No heat or no cooling? <span className="mono tabular-nums">{site.phone}</span>
        </a>
      </div>
    </div>
  );
}

/** Floating pill header (ref 1/2): logo, nav, 24/7 phone pill, dark CTA. */
export function Header() {
  return (
    <header className="sticky top-0 z-50 px-3 pt-3 sm:px-5">
      <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between gap-3 rounded-full border border-[var(--line)] bg-[var(--cream)]/85 pl-4 pr-2 shadow-[0_10px_30px_-18px_rgba(16,22,47,.35)] backdrop-blur-md sm:pl-5">
        <Link href="/" aria-label={`${site.name} — home`} className="min-w-0 py-2">
          <Logo />
        </Link>
        <nav className="hidden items-center lg:flex" aria-label="Main">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className="rounded-full px-3.5 py-2.5 text-[15px] text-[var(--ink)]/80 transition-colors duration-200 hover:bg-[var(--ink)]/5 hover:text-[var(--ink)]">
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-2">
          <a href={tel} className="hidden min-h-12 items-center gap-2.5 rounded-full border border-[var(--line)] bg-white/70 px-4 mono text-[13px] tabular-nums transition-colors duration-200 hover:border-[var(--ink)]/40 xl:inline-flex">
            <span aria-hidden className="live-dot" />
            24/7 <span className="text-[var(--ink)]">{site.phone}</span>
          </a>
          <a
            href={BOOK}
            className="group hidden min-h-12 items-center gap-2 rounded-full bg-[var(--ink)] py-1 pl-5 pr-1 font-semibold text-[var(--cream)] transition-colors duration-200 hover:bg-[var(--cobalt)] sm:inline-flex"
          >
            {site.headerCta}
            <span className="grid h-10 w-10 place-items-center rounded-full bg-white/10 transition-transform duration-200 group-hover:translate-x-0.5">
              <Arrow />
            </span>
          </a>
          <MobileMenu>
            {NAV.map((n) => (
              <Link key={n.href} href={n.href} className="block rounded-xl px-3 py-3 text-base hover:bg-[var(--ink)]/5">
                {n.label}
              </Link>
            ))}
            <a href={tel} className="mt-2 flex items-center justify-center gap-2 rounded-full border border-[var(--line)] px-3 py-3 font-semibold">
              <PhoneIcon className="h-4 w-4 text-[var(--cobalt)]" /> {site.phone}
            </a>
            <a href={BOOK} className="mt-2 block rounded-full bg-[var(--accent)] px-3 py-3 text-center font-semibold text-[var(--ink)]">
              {site.ctaOnline}
            </a>
          </MobileMenu>
        </div>
      </div>
    </header>
  );
}

export function Footer() {
  const h = 'mono-label text-white/55';
  return (
    <footer className="bg-[var(--ink)] text-white">
      <div className="mx-auto max-w-[1400px] px-5 pb-10 pt-16 sm:px-6 sm:pt-20">
        <div className="grid gap-8 border-b border-white/10 pb-12 md:grid-cols-[1.4fr_1fr] md:items-end">
          <p className="display text-balance text-[clamp(2.4rem,6vw,4.5rem)]">
            Cold house at 2 a.m.? <span className="text-[var(--accent)]">We pick up.</span>
          </p>
          <a href={tel} className="group flex items-center justify-between gap-4 rounded-3xl bg-white/5 p-5 transition-colors duration-200 hover:bg-white/10 md:justify-self-end">
            <span>
              <span className="mono-label flex items-center gap-2 text-white/60"><span aria-hidden className="live-dot" /> 24/7 emergency line</span>
              <span className="display mt-2 block text-3xl tabular-nums sm:text-4xl">{site.phone}</span>
            </span>
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[var(--accent)] text-[var(--ink)]"><PhoneIcon className="h-5 w-5" /></span>
          </a>
        </div>
        <div className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className={h}>Visit the shop</p>
            <p className="mt-3 text-sm leading-relaxed text-white/80">{site.address}</p>
            <a href={mapUrl} className="mt-1 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-[var(--accent)] hover:text-white">
              Get directions <Arrow />
            </a>
          </div>
          <div>
            <p className={h}>Hours</p>
            <dl className="mt-3 space-y-1.5 text-sm">
              {site.hours.map((x) => (
                <div key={x.days} className="flex justify-between gap-4">
                  <dt className="text-white/60">{x.days}</dt>
                  <dd className="text-right tabular-nums">{x.time}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <p className={h}>Serving</p>
            <p className="mt-3 text-sm leading-relaxed text-white/70">{site.neighbourhoods.join(' · ')}</p>
          </div>
          <div>
            <p className={h}>Contact</p>
            <p className="mt-2 break-all"><a href={`mailto:${site.email}`} className="inline-flex min-h-11 items-center text-sm text-white/80 hover:text-white">{site.email}</a></p>
            <nav aria-label="Footer" className="mt-2 grid grid-cols-2 gap-x-4">
              {NAV.map((n) => (
                <Link key={n.href} href={n.href} className="inline-flex min-h-11 items-center text-sm text-white/70 hover:text-white">{n.label}</Link>
              ))}
            </nav>
          </div>
        </div>
        <p className="border-t border-white/10 pt-6 text-xs text-white/50">
          © {new Date().getFullYear()} {site.name} · {site.licence} · Est. {site.established}
        </p>
      </div>
    </footer>
  );
}

/** Fixed bottom bar on phones: call + book (mobile-first hard rule). */
export function StickyCallBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 flex gap-2 border-t border-[var(--line)] bg-[var(--cream)]/95 px-3 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] backdrop-blur md:hidden">
      <a href={tel} className="flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full border border-[var(--ink)]/15 bg-white font-semibold">
        <PhoneIcon className="h-4 w-4 text-[var(--cobalt)]" /> Call 24/7
      </a>
      <a href={BOOK} className="flex min-h-12 flex-[1.3] items-center justify-center rounded-full bg-[var(--accent)] font-semibold text-[var(--ink)]">
        {site.stickyCta}
      </a>
    </div>
  );
}
