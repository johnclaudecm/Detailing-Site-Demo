// Root layout for the auto-detailing-noir template — its own chrome, fonts
// and theme; nothing from packages/site-core. src/app/layout.tsx re-exports
// the ACTIVE template's layout (switch spot 6).
import type { Metadata, Viewport } from 'next';
import { Michroma, Manrope } from 'next/font/google';
import './theme.css';
import { Header, Footer, StickyCallBar } from './components/Chrome';
import { site } from '@/site-config';

const display = Michroma({ weight: '400', subsets: ['latin'], variable: '--font-display' });
const body = Manrope({ subsets: ['latin'], variable: '--font-body' });

export const metadata: Metadata = {
  title: {
    default: `${site.name} — ${site.serviceLabel} in ${site.area}, ${site.city}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#050607',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-CA" className={`${display.variable} ${body.variable}`}>
      <body className="noir flex min-h-screen flex-col">
        <Header />
        <div className="flex-1 pb-14 md:pb-0">{children}</div>
        <Footer />
        <StickyCallBar />
      </body>
    </html>
  );
}
