/**
 * Everything the brand site says about itself lives here.
 *
 * Leave a value as '' (or a list empty) until you have it. Preview links show a
 * marked gap so nobody forgets it; the live site leaves the gap out.
 */
export const isLive = process.env.VERCEL_ENV === 'production';

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.urbansportsstudio.in').replace(/\/+$/, '');

export const contact = {
  /** Country code first, digits only, for example 9198XXXXXXXX. Set in Vercel. */
  whatsapp: (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '').replace(/\D/g, ''),
  email: 'Urbansportsstudio@gmail.com',
  instagram: '', // handle without the @
  address: '',
  city: 'Gurugram, Haryana',
};

export const business = {
  legalName: '', // the name on the GST certificate
  gstin: '',
  grievanceOfficer: '',
};

/** One or two paragraphs: the year you started, who started it, and why. */
export const story: string[] = [];

/** photo: put the file in public/people and write '/people/name.jpg' here. */
export const people: { name: string; role: string; line: string; photo: string; shop: ShopId }[] = [];

export type ShopId = 'shop' | 'sportswear' | 'auction' | 'uscl';

export const SHOPS: { id: ShopId; name: string; short: string; href: string; bg: string; ink: string }[] = [
  { id: 'shop', name: 'Shop', short: 'Shop', href: '/shop', bg: '#f0ad26', ink: '#5c0d13' },
  { id: 'sportswear', name: 'Sportswear', short: 'Sportswear', href: '/sportswear', bg: '#b8265a', ink: '#fff0d6' },
  { id: 'auction', name: 'Auction House', short: 'Auction', href: '/auction-house', bg: '#a92e10', ink: '#fff0d6' },
  { id: 'uscl', name: 'USCL', short: 'USCL', href: '/uscl', bg: '#f3e6c8', ink: '#0d4f3f' },
];
export const shopIndex = (id: ShopId) => SHOPS.findIndex((s) => s.id === id);

export const LEAGUES = [
  { name: 'Urban Sports Champions League', note: '14 franchises. Website and live auction.', image: '/work/uscl.webp', href: '/uscl' },
  { name: 'BallPark Corporate Cricket League', note: '13 franchises. Website and auction portal.', image: '/work/bpccl.webp', href: 'https://www.bpccl.in' },
  { name: 'Livesport Premier League', note: '12 franchises. Website, auction portal and apparel.', image: '/work/lpl.webp', href: 'https://www.livesportpremierleague.in' },
];

/** A link that opens a chat with the message typed in, or an email until a WhatsApp number is set. */
export function messageLink(text: string, subject = 'Enquiry from the website'): string {
  return contact.whatsapp
    ? `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(text)}`
    : `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;
}
/** The word for that link, so a button never promises WhatsApp and opens email. */
export const chatApp = contact.whatsapp ? 'WhatsApp' : 'email';

export const formatPhone = (digits: string) =>
  /^91\d{10}$/.test(digits) ? `+91 ${digits.slice(2, 7)} ${digits.slice(7)}` : `+${digits}`;
