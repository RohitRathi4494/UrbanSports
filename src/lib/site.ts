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

/** tone is the shop's backdrop everywhere (see site.css). size is the size of public/cutouts/<id>.webp. */
export const SHOPS: { id: ShopId; name: string; line: string; href: string; tone: string; size: [number, number] }[] = [
  { id: 'shop', name: 'Shop', line: 'Bats, pads, gloves and bags', href: '/shop', tone: 'grey', size: [900, 1009] },
  { id: 'sportswear', name: 'Sportswear', line: 'Jerseys with your names', href: '/sportswear', tone: 'lime', size: [717, 742] },
  { id: 'auction', name: 'Auction House', line: 'Websites and live bidding', href: '/auction-house', tone: 'screen', size: [988, 960] },
  { id: 'uscl', name: 'USCL', line: 'Our own T20 league', href: '/uscl', tone: 'night', size: [900, 1059] },
];
export const shopIndex = (id: ShopId) => SHOPS.findIndex((s) => s.id === id);

export const LEAGUES = [
  { name: 'Urban Sports Champions League', note: '14 franchises. We run the league, the website and the auction.', image: '/work/uscl.webp', href: '/uscl' },
  { name: 'BallPark Corporate Cricket League', note: '13 franchises. We built the website and the auction portal.', image: '/work/bpccl.webp', href: 'https://www.bpccl.in' },
  { name: 'Livesport Premier League', note: '12 franchises. We built the website and auction portal, and make the kit.', image: '/work/lpl.webp', href: 'https://www.livesportpremierleague.in' },
];

/** League logos on the home page. Files are in public/leagues. */
export const PARTNERS: { name: string; logo: string; size: [number, number]; href: string }[] = [
  { name: 'USCL', logo: '/leagues/uscl.webp', size: [467, 560], href: '/uscl' },
  { name: 'BPCCL', logo: '/leagues/bpccl.webp', size: [473, 488], href: 'https://www.bpccl.in' },
  { name: 'LPL', logo: '/leagues/lpl.webp', size: [478, 520], href: 'https://www.livesportpremierleague.in' },
  { name: 'Champions Den', logo: '/leagues/champions-den.webp', size: [900, 231], href: '/uscl' },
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
