// Root layout for the auto-repair-graphite template — its own chrome, fonts
// and theme; nothing from packages/site-core. src/app/layout.tsx re-exports
// the ACTIVE template's layout (switch spot 5).
import type { Metadata, Viewport } from 'next';
import { Barlow_Condensed, Archivo, IBM_Plex_Mono } from 'next/font/google';
import './theme.css';
import { UtilityBar, Header, Ticker, Footer, StickyCallBar } from './components/Chrome';
import { TachGauge } from './components/TachGauge';
import { site } from '@/site-config';

const display = Barlow_Condensed({ weight: ['300', '600'], style: ['normal', 'italic'], subsets: ['latin'], variable: '--font-display' });
const body = Archivo({ subsets: ['latin'], variable: '--font-body' });
const mono = IBM_Plex_Mono({ weight: ['400', '500'], subsets: ['latin'], variable: '--font-plex' });

export const metadata: Metadata = {
  title: {
    default: `${site.name} — ${site.serviceLabel} in ${site.area}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#17181a',
  viewportFit: 'cover', // lets the call bar pad for the iPhone home indicator
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-CA" className={`${display.variable} ${body.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        {/* marks JS as running before paint → enables reveals and wipes */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className="graphite flex min-h-screen flex-col pb-[calc(3.25rem+env(safe-area-inset-bottom))] md:pb-0">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:bg-[var(--accent)] focus:px-4 focus:py-2 focus:text-[var(--graphite)]">
          Skip to content
        </a>
        <UtilityBar />
        <Header />
        <Ticker />
        <div id="main" className="flex-1">{children}</div>
        <Footer />
        <StickyCallBar />
        <TachGauge />
      </body>
    </html>
  );
}
