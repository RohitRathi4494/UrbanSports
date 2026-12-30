import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import { Toaster } from 'react-hot-toast';
import { ShutterProvider } from '@/components/gali/Shutter';
import { isLive, SITE_URL } from '@/lib/site';
import './globals.css';
import './gali.css';

const yatra = localFont({ src: '../fonts/yatra-one.woff2', weight: '400', variable: '--font-yatra', display: 'swap' });
const mukta = localFont({
  src: [{ path: '../fonts/mukta-500.woff2', weight: '500' }, { path: '../fonts/mukta-700.woff2', weight: '700' }],
  variable: '--font-mukta', display: 'swap',
});

const description = 'Cricket gear, team sportswear, league websites and live player auctions. From Urban Sports Studio, the Gurugram team behind the Urban Sports Champions League.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: 'Urban Sports Studio, Gurugram: everything cricket', template: '%s | Urban Sports Studio' },
  description,
  openGraph: { title: 'Everything cricket. One gali.', description, siteName: 'Urban Sports Studio', locale: 'en_IN', type: 'website' },
  twitter: { card: 'summary_large_image' },
  robots: isLive ? undefined : { index: false, follow: false },
};
export const viewport: Viewport = { themeColor: '#16184b' };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" className={`${yatra.variable} ${mukta.variable}`} data-scroll-behavior="smooth">
      <body>
        <ShutterProvider>{children}</ShutterProvider>
        <Toaster position="bottom-center" toastOptions={{ duration: 3000, style: { background: '#0c0e30', color: '#fff0d6', borderRadius: '6px', fontWeight: 700 } }} />
      </body>
    </html>
  );
}
