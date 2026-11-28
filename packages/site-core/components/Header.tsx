import Link from 'next/link';

type Props = {
  name: string;
  phone: string;
  ctaLabel: string;
  ctaHref?: string;
  logo?: string;
  /** false = no Gallery link (template has no photos yet). */
  gallery?: boolean;
};

const NAV = [
  { label: 'Services', href: '/services' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

function navLinks(className: string, gallery: boolean) {
  return NAV.filter((item) => gallery || item.href !== '/gallery').map((item) => (
    <Link key={item.href} href={item.href} className={className}>
      {item.label}
    </Link>
  ));
}

/** Sticky top header: logo, nav, phone, book CTA. Mobile: hamburger menu. */
export function Header({
  name,
  phone,
  ctaLabel,
  ctaHref = '/#book',
  logo = '🔧',
  gallery = true,
}: Props) {
  const tel = 'tel:' + phone.replace(/[^0-9+]/g, '');
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="relative mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4">
        <Link
          href="/"
          className="flex min-w-0 items-center gap-2 font-bold text-slate-900"
        >
          <span
            aria-hidden
            className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-[var(--accent)] text-white"
          >
            {logo}
          </span>
          <span className="truncate">{name}</span>
        </Link>

        <nav className="hidden gap-6 text-sm font-semibold text-slate-600 md:flex">
          {navLinks('hover:text-slate-900', gallery)}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={tel}
            className="hidden text-sm font-bold text-slate-900 hover:text-[var(--accent)] sm:block"
          >
            {phone}
          </a>
          <Link
            href={ctaHref}
            className="rounded-lg bg-[var(--accent)] px-4 py-2 text-sm font-bold text-white"
          >
            {ctaLabel}
          </Link>
          <details className="group relative md:hidden">
            <summary
              aria-label="Menu"
              className="grid h-10 w-10 cursor-pointer list-none place-items-center rounded-lg border border-slate-200 text-xl [&::-webkit-details-marker]:hidden"
            >
              ☰
            </summary>
            <nav className="absolute right-0 top-full w-52 overflow-hidden rounded-b-xl border border-slate-200 bg-white shadow-xl">
              <Link
                href="/"
                className="block px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                Home
              </Link>
              {navLinks('block px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50', gallery)}
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
