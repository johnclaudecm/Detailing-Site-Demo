// Root layout for the auto-detailing-atelier-v2 template — its own chrome, fonts
// and theme; nothing from packages/site-core. src/app/layout.tsx re-exports
// the ACTIVE template's layout (switch spot 5).
import type { Metadata, Viewport } from 'next';
import { Instrument_Serif, Geist } from 'next/font/google';
import './theme.css';
import { Header, Footer, StickyCallBar } from './components/Chrome';
import { site } from '@/site-config';

const display = Instrument_Serif({ weight: '400', style: ['normal', 'italic'], subsets: ['latin'], variable: '--font-display' });
const body = Geist({ subsets: ['latin'], variable: '--font-body' });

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
  themeColor: '#f4efe6',
  viewportFit: 'cover', // lets the call bar pad for the iPhone home indicator
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-CA" className={`${display.variable} ${body.variable}`} suppressHydrationWarning>
      <head>
        {/* marks JS as running before paint → enables the reveal fade-ins */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className="atelier flex min-h-screen flex-col pb-[calc(3.5rem+env(safe-area-inset-bottom))] md:pb-0">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-[var(--ink)] focus:px-4 focus:py-2 focus:text-[var(--cream)]">
          Skip to content
        </a>
        <Header />
        <div id="main" className="flex-1">{children}</div>
        <Footer />
        <StickyCallBar />
        {/* Thin page-progress line (ref 10) — pure CSS scroll timeline, hidden where unsupported */}
        <div aria-hidden className="page-progress" />
      </body>
    </html>
  );
}
