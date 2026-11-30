// Root layout for the auto-detailing-noir-v2 template — its own chrome, fonts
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
  viewportFit: 'cover', // lets the call bar pad for the iPhone home indicator
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-CA" className={`${display.variable} ${body.variable}`} suppressHydrationWarning>
      <head>
        {/* marks JS as running before paint → enables the reveal fade-ins */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className="noir flex min-h-screen flex-col pb-[calc(3.5rem+env(safe-area-inset-bottom))] md:pb-0">
        <Header />
        <div className="flex-1">{children}</div>
        <Footer />
        <StickyCallBar />
      </body>
    </html>
  );
}
