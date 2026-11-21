import type { Metadata, Viewport } from 'next';
import './globals.css';
import { StickyCallBar } from '@site-core/components/StickyCallBar';

export const metadata: Metadata = {
  title: 'SiteBuilder',
  description: 'Cold-call demo site generator',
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
      <body>
        {children}
        {/* Phone + book CTA fixed on every screen (mobile-first hard rule) */}
        <StickyCallBar phone="416-555-0100" href="#book" />
      </body>
    </html>
  );
}
