import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import { Toaster } from 'react-hot-toast';
import { isLive, SITE_URL } from '@/lib/site';
import './globals.css';
import './site.css';

const archivo = localFont({
  src: '../fonts/archivo.woff2', weight: '100 900', variable: '--font-archivo', display: 'swap',
  declarations: [{ prop: 'font-stretch', value: '62% 125%' }],
});

const description = 'Cricket gear, team sportswear, league websites and live player auctions. From Urban Sports Studio, the Gurugram team behind the Urban Sports Champions League.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: 'Urban Sports Studio, Gurugram: cricket gear, team kit and league auctions', template: '%s | Urban Sports Studio' },
  description,
  openGraph: { title: 'Everything your team needs to play cricket', description, siteName: 'Urban Sports Studio', locale: 'en_IN', type: 'website' },
  twitter: { card: 'summary_large_image' },
  robots: isLive ? undefined : { index: false, follow: false },
};
export const viewport: Viewport = { themeColor: '#ffffff' };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" className={archivo.variable} data-scroll-behavior="smooth">
      <body>
        {children}
        <Toaster position="bottom-center" toastOptions={{ duration: 3000, style: { background: '#131a3a', color: '#fff', borderRadius: '6px', fontWeight: 700 } }} />
      </body>
    </html>
  );
}
