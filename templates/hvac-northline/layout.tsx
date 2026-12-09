// Root layout for the hvac-northline template — its own chrome, fonts and theme.
// src/app/layout.tsx re-exports the ACTIVE template's layout (switch spot 5).
import type { Metadata, Viewport } from 'next';
import { Bricolage_Grotesque, DM_Sans, DM_Mono } from 'next/font/google';
import './theme.css';
import { OfferBar, Header, Footer, StickyCallBar } from './components/Chrome';
import { site } from '@/site-config';

const display = Bricolage_Grotesque({ subsets: ['latin'], axes: ['opsz', 'wdth'], variable: '--font-display' });
const body = DM_Sans({ subsets: ['latin'], variable: '--font-body' });
const mono = DM_Mono({ weight: ['400', '500'], subsets: ['latin'], variable: '--font-mono' });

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
  themeColor: '#f5f0e6',
  viewportFit: 'cover', // lets the call bar pad for the iPhone home indicator
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-US" className={`${display.variable} ${body.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        {/* marks JS as running before paint → hero starts frosted instead of flashing warm */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className="northline flex min-h-screen flex-col pb-[calc(4rem+env(safe-area-inset-bottom))] md:pb-0">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-[var(--ink)] focus:px-4 focus:py-2 focus:text-white">
          Skip to content
        </a>
        <OfferBar />
        <Header />
        <div id="main" className="flex-1">{children}</div>
        <Footer />
        <StickyCallBar />
      </body>
    </html>
  );
}
