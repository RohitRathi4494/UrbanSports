import type { NextConfig } from 'next';

/**
 * Where the league site lives. It moves from www.urbansportsstudio.in to its own
 * subdomain when this site takes over the main domain. Until then preview links
 * point at the current address. NEXT_PUBLIC_USCL_URL overrides both.
 */
const MAIN_DOMAIN = 'https://www.urbansportsstudio.in';
const uscl = (process.env.NEXT_PUBLIC_USCL_URL
  || (process.env.VERCEL_ENV === 'production' ? 'https://uscl.urbansportsstudio.in' : MAIN_DOMAIN)).replace(/\/+$/, '');
const leagueMoved = uscl !== MAIN_DOMAIN;

const to = (source: string, destination: string) => ({ source, destination, permanent: false });

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async redirects() {
    return [
      to('/uscl', uscl),
      to('/uscl/:path*', `${uscl}/:path*`),
      // The first version of the store had these addresses.
      to('/products', '/shop/products'),
      to('/product/:slug', '/shop/product/:slug'),
      to('/category/:slug', '/shop/category/:slug'),
      to('/cart', '/shop/cart'),
      to('/checkout', '/shop/checkout'),
      to('/order/:id', '/shop/order/:id'),
      to('/about', '/#about'),
      to('/contact', '/#contact'),
      // League links already shared on this domain keep working after the move.
      ...(leagueMoved
        ? ['/register', '/fixtures', '/franchises', '/sponsors', '/live', '/pools', '/auction', '/franchise', '/admin']
            .flatMap((path) => [to(path, `${uscl}${path}`), to(`${path}/:rest*`, `${uscl}${path}/:rest*`)])
        : [to('/admin', '/shop/admin'), to('/admin/:rest*', '/shop/admin/:rest*')]),
    ];
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
      { source: '/(photos|crests|work|cutouts|leagues)/:file*', headers: [{ key: 'Cache-Control', value: 'public, max-age=604800, stale-while-revalidate=86400' }] },
      { source: '/shop/order/:id', headers: [{ key: 'Referrer-Policy', value: 'no-referrer' }, { key: 'X-Robots-Tag', value: 'noindex' }] },
    ];
  },
};

export default nextConfig;
