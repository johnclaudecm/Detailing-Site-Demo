import Link from 'next/link';
import { site } from '@/site-config';
import { CtaButton, ShieldLogo, SocialHexRow } from './ui';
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
      <span className="relative grid h-11 w-9 shrink-0 place-items-center text-[var(--accent)]">
        <ShieldLogo className="absolute inset-0 h-full w-full" />
        <span className="font-display relative -mt-1 text-[10px] text-black">{site.logo}</span>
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
        <div className="float-in min-w-0">
          <Logo />
        </div>
        <nav className="float-in hidden items-center gap-1 [--float-from:-11px] lg:flex" aria-label="Main">
          {NAV.map((n, i) => (
            <span key={n.href} className="flex items-center">
              {i > 0 && <span className="px-2 text-[var(--accent)]/60">/</span>}
              <Link
                href={n.href}
                className="inline-block py-3 text-xs font-bold uppercase tracking-widest text-slate-200 transition hover:text-[var(--accent)]"
              >
                {n.label}
              </Link>
            </span>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-2">
          <span className="float-in hidden sm:inline-flex">
            <CtaButton href="/#book" size="sm">{site.headerCta}</CtaButton>
          </span>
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

/** SPEC #17: hex art; logo, blurb + map left; glass card with links, social, areas, contact, CTA right. */
export function Footer() {
  const h = 'font-display text-xs text-[var(--accent)]';
  return (
    <footer className="relative overflow-hidden bg-black">
      <div className="hex-bg hex-art absolute inset-y-0 left-0 w-1/2 opacity-50 [mask-image:linear-gradient(90deg,#000_30%,transparent)]" aria-hidden />
      <div className="absolute inset-0 bg-[linear-gradient(120deg,transparent_45%,rgba(29,204,187,.25))]" aria-hidden />
      <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-14 lg:grid-cols-[1fr_1.25fr] lg:py-20">
        <div>
          <Logo />
          <p className="mt-5 max-w-lg text-sm leading-relaxed text-slate-300">{site.description}</p>
          <iframe
            title={`Map to ${site.name}`}
            src={`https://maps.google.com/maps?q=${encodeURIComponent(site.address)}&z=14&output=embed`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="mt-6 h-44 w-full max-w-lg rounded-md border border-white/10 grayscale-[.3]"
          />
        </div>
        <div className="glass-panel grid gap-8 rounded-md border border-white/10 p-6 sm:grid-cols-[1fr_1fr_1.5fr] sm:p-8">
          <div>
            <h3 className={h}>Quick links</h3>
            <ul className="mt-3 text-sm text-slate-200">
              {NAV.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="inline-block py-3 font-semibold uppercase tracking-wide hover:text-[var(--accent)]">{n.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className={h}>Social media</h3>
            <SocialHexRow className="mt-4" />
            <h3 className={`${h} mt-7`}>Service areas</h3>
            <ul className="mt-3 space-y-2 text-[13px] font-semibold uppercase tracking-wide text-slate-200">
              {site.neighbourhoods.slice(0, 5).map((n) => <li key={n}>{n}</li>)}
            </ul>
          </div>
          <div className="text-sm text-slate-200">
            <h3 className={h}>Our location</h3>
            <p className="mt-3">{site.address}</p>
            <h3 className={`${h} mt-6`}>Contact us</h3>
            <p className="mt-1"><a href={tel()} className="inline-block py-2.5 font-bold text-white hover:text-[var(--accent)]">{site.phone}</a></p>
            <p className="break-all"><a href={`mailto:${site.email}`} className="inline-block py-2.5 underline decoration-white/30 underline-offset-4 hover:text-white">{site.email}</a></p>
            <h3 className={`${h} mt-6`}>Business hours</h3>
            <dl className="mt-3 space-y-1">
              {site.hours.map((x) => (
                <div key={x.days} className="flex justify-between gap-3">
                  <dt>{x.days}</dt>
                  <dd className="font-semibold text-white">{x.time}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="sm:col-span-3 [&>a]:flex [&>a]:w-full">
            <CtaButton href="/#book">{site.headerCta}</CtaButton>
          </div>
        </div>
      </div>
      <div className="relative border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 px-4 py-3">
          <p className="py-2 text-[13px] text-slate-300">
            © {new Date().getFullYear()} {site.name}. All prices in CAD + HST.
          </p>
          <MotionToggle />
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
