import type { Metadata, Viewport } from 'next';
import './globals.css';
import { Header } from '@site-core/components/Header';
import { Footer } from '@site-core/components/Footer';
import { StickyCallBar } from '@site-core/components/StickyCallBar';
import { site } from '@/site-config';

export const metadata: Metadata = {
  title: {
    default: `${site.name} — Auto Repair in ${site.area}, ${site.city}`,
    template: `%s | ${site.name}`,
  },
  description:
    'Licensed 310S auto repair in Scarborough, Toronto. Oil changes, brakes, tires and winter tire changeover. Book online and save $10.',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-CA">
      <body className="flex min-h-screen flex-col">
        <Header
          name={site.name}
          phone={site.phone}
          ctaLabel={site.headerCta}
          ctaHref="/#book"
        />
        <div className="flex-1 pb-14 md:pb-0">{children}</div>
        <Footer site={site} />
        {/* Phone + book CTA fixed on every screen (mobile-first hard rule) */}
        <StickyCallBar
          phone={site.phone}
          href="/#book"
          label={site.stickyCta}
        />
      </body>
    </html>
  );
}
