import Link from 'next/link';
import type { SiteConfig } from '@/site-config';

type Props = {
  site: SiteConfig;
};

/** Global footer: brand, quick links, hours, contact + service areas. */
export function Footer({ site }: Props) {
  const tel = 'tel:' + site.phone.replace(/[^0-9+]/g, '');
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-slate-200 bg-slate-50 px-4 py-12 text-slate-600">
      <div className="mx-auto grid max-w-6xl gap-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="flex items-center gap-2 font-bold text-slate-900">
            <span
              aria-hidden
              className="grid h-9 w-9 place-items-center rounded-lg bg-[var(--accent)] text-white"
            >
              🔧
            </span>
            {site.name}
          </p>
          <p className="mt-3 text-sm leading-relaxed">
            Licensed 310S auto repair serving {site.area} and the greater{' '}
            {site.city} area since {site.established}.
          </p>
          <div className="mt-4 flex gap-3 text-sm font-semibold">
            <a href={site.social.facebook} className="hover:text-[var(--accent)]">
              Facebook
            </a>
            <a href={site.social.instagram} className="hover:text-[var(--accent)]">
              Instagram
            </a>
          </div>
        </div>

        <nav aria-label="Quick links">
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900">
            Explore
          </h2>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <Link href="/services" className="hover:text-[var(--accent)]">
                Services
              </Link>
            </li>
            <li>
              <Link href="/gallery" className="hover:text-[var(--accent)]">
                Gallery
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-[var(--accent)]">
                About
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-[var(--accent)]">
                Contact
              </Link>
            </li>
            <li>
              <Link href="/#book" className="hover:text-[var(--accent)]">
                Book online
              </Link>
            </li>
          </ul>
        </nav>

        <div>
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900">
            Hours
          </h2>
          <dl className="mt-3 space-y-2 text-sm">
            {site.hours.map((row) => (
              <div key={row.days} className="flex justify-between gap-3">
                <dt>{row.days}</dt>
                <dd className="font-semibold text-slate-900">{row.time}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div>
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900">
            Contact
          </h2>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <a href={tel} className="font-bold text-slate-900 hover:text-[var(--accent)]">
                {site.phone}
              </a>
            </li>
            <li>{site.email}</li>
            <li>{site.address}</li>
            <li className="pt-2 text-xs">
              Serving:{' '}
              {site.neighbourhoods.join(' · ')}
            </li>
          </ul>
        </div>
      </div>
      <div className="mx-auto mt-10 max-w-6xl border-t border-slate-200 pt-6 text-xs sm:flex sm:justify-between">
        <p>
          © {year} {site.name}. All rights reserved.
        </p>
        <p>All prices in CAD + HST.</p>
      </div>
    </footer>
  );
}
