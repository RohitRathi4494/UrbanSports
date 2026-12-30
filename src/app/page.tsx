import type { ReactNode } from 'react';
import Footer from '@/components/gali/Footer';
import Gali from '@/components/gali/Gali';
import Gap from '@/components/gali/Gap';
import Header from '@/components/gali/Header';
import { ShopLink } from '@/components/gali/Shutter';
import { chatApp, contact, formatPhone, isLive, LEAGUES, messageLink, people, SHOPS, shopIndex, SITE_URL, story, type ShopId } from '@/lib/site';

const OFFER: { shop: ShopId; title: string; points: string[]; cta: string; image: string; alt: string; at: string; btn: string; btnInk: string }[] = [
  { shop: 'shop', title: 'Cricket gear', points: ['Bats, balls, pads, gloves and helmets', 'Kit bags for players and teams', 'Gear customised for your side'], cta: 'Open the Shop', image: '/gali/shop.webp', alt: 'Bats, balls, stumps and a kit bag in the shop', at: '50% 100%', btn: '#5c0d13', btnInk: '#fff0d6' },
  { shop: 'sportswear', title: 'Sportswear', points: ['Jerseys with your names and numbers', 'Personalised kit bags', 'Merchandise for whole leagues'], cta: 'Design a jersey', image: '/gali/sportswear.webp', alt: 'Team jerseys hanging on a rail', at: '50% 35%', btn: '#fff0d6', btnInk: '#5c0a2c' },
  { shop: 'auction', title: 'League websites and auctions', points: ['A website for your league', 'Online player registration', 'Live auction with a login for every franchise'], cta: 'Try a live auction', image: '/gali/auction.webp', alt: 'Auction screen showing a live bid', at: '50% 40%', btn: '#ffd654', btnInk: '#3a0c10' },
  { shop: 'uscl', title: 'Our own league, USCL', points: ['T20 cricket at Champions Den, Bandhwari', '14 franchises, now in Season 2', 'Places for sponsors and partners'], cta: 'Step into USCL', image: '/gali/uscl.webp', alt: 'The USCL trophy under pennants', at: '50% 45%', btn: '#0d5c48', btnInk: '#fff0d6' },
];

const draftPeople: typeof people = [
  { name: 'Name', role: 'Runs the Shop', line: 'One line about them', photo: '', shop: 'shop' },
  { name: 'Name', role: 'Runs Sportswear', line: 'One line about them', photo: '', shop: 'sportswear' },
  { name: 'Name', role: 'Runs the Auction House', line: 'One line about them', photo: '', shop: 'auction' },
  { name: 'Name', role: 'Runs USCL', line: 'One line about them', photo: '', shop: 'uscl' },
];

const paint = (shop: ShopId) => SHOPS[shopIndex(shop)];

export default function Home() {
  const crew = people.length ? people : isLive ? [] : draftPeople;
  const draft = !people.length;
  const sections: [string, string][] = [['about', 'About us'], ['offer', 'What we do'], ['work', 'Our work'], ...(crew.length ? [['people', 'Our people'] as [string, string]] : []), ['contact', 'Contact']];
  const missing = [!contact.whatsapp && 'WhatsApp number', !contact.instagram && 'Instagram', !contact.address && 'address'].filter(Boolean);
  const schema = {
    '@context': 'https://schema.org', '@type': 'SportsActivityLocation', name: 'Urban Sports Studio', url: SITE_URL, image: `${SITE_URL}/opengraph-image.jpg`,
    email: contact.email, ...(contact.whatsapp && { telephone: `+${contact.whatsapp}` }),
    address: { '@type': 'PostalAddress', ...(contact.address && { streetAddress: contact.address }), addressLocality: 'Gurugram', addressRegion: 'Haryana', addressCountry: 'IN' },
    ...(contact.instagram && { sameAs: [`https://www.instagram.com/${contact.instagram}`] }),
  };
  const contactLines: ReactNode[] = [
    contact.whatsapp && <a key="w" className="plain" href={`tel:+${contact.whatsapp}`}>{formatPhone(contact.whatsapp)}</a>,
    <a key="e" className="plain" style={{ overflowWrap: 'anywhere' }} href={`mailto:${contact.email}`}>{contact.email}</a>,
    contact.instagram && <a key="i" className="plain" href={`https://www.instagram.com/${contact.instagram}`}>@{contact.instagram}</a>,
    <span key="a">{contact.address && `${contact.address}, `}{contact.city}</span>,
  ];

  return (
    <div className="site">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
      <Header sections={sections} />
      <main id="main">
        <Gali />

        <section id="about" style={{ background: 'var(--teal)' }}>
          <div className="in" style={{ paddingBlock: '56px 36px' }}><h2 className="h2">About us</h2></div>
          <img className="wall" src="/gali/wall.webp" loading="lazy" width={2000} height={860} alt="A teal wall at night with Urban Sports painted on it, chalk stumps, a kit bag and a bat" />
          <div className="in pad two">
            <div className="prose">
              <p className="y h3">We run a cricket league ourselves, so we know what yours needs.</p>
              <p>Urban Sports Studio is a cricket business in Gurugram. We sell gear, make sportswear for teams, build league websites and run live player auctions.</p>
              <p>We use all of it in our own league. USCL is in its second season with 14 franchises, and every squad was picked at an auction on our portal.</p>
              {story.map((p) => <p key={p}>{p}</p>)}
              <Gap show={!story.length}>your story: the year you started, who started it, and why</Gap>
            </div>
            <img src="/gali/champions.webp" loading="lazy" width={698} height={496} alt="Winning team in Urban Sports jerseys lifting the trophy" style={{ maxWidth: 560, width: '100%', height: 'auto', borderRadius: 6 }} />
          </div>
        </section>

        <section id="offer">
          <div className="in" style={{ paddingBlock: '72px 40px', display: 'flex', flexWrap: 'wrap', gap: '12px 64px', alignItems: 'baseline', justifyContent: 'space-between' }}>
            <h2 className="h2">What we do</h2>
            <p style={{ maxWidth: 400 }}>One player, one team or a whole league. Take one thing or all four.</p>
          </div>
          {OFFER.map((o) => (
            <article key={o.shop} className="row" style={{ background: paint(o.shop).bg, color: paint(o.shop).ink, '--paint': paint(o.shop).bg } as React.CSSProperties}>
              <div className="cover"><img src={o.image} loading="lazy" alt={o.alt} style={{ objectPosition: o.at }} /></div>
              <div className="row-text">
                <h3 className="h3" style={{ fontSize: 'clamp(38px, 4.6vw, 60px)' }}>{o.title}</h3>
                <ul className="rules" style={{ maxWidth: 460 }}>{o.points.map((p) => <li key={p}>{p}</li>)}</ul>
                <ShopLink shop={o.shop} className="btn" style={{ background: o.btn, color: o.btnInk }}>{o.cta}</ShopLink>
              </div>
            </article>
          ))}
        </section>

        <section id="work"><div className="in pad">
          <h2 className="h2" style={{ marginBottom: 36 }}>Three leagues, 39 franchises</h2>
          <div className="works">
            {LEAGUES.map((l) => (
              <a key={l.name} href={l.href}><img src={l.image} loading="lazy" width={1264} height={790} alt="" /><h3 className="h3" style={{ fontSize: 30 }}>{l.name}</h3><p>{l.note}</p></a>
            ))}
          </div>
        </div></section>

        {crew.length > 0 && (
          <section id="people" style={{ background: 'var(--paper)', color: 'var(--green)' }}><div className="in pad">
            <h2 className="h2" style={{ marginBottom: 36 }}>The people behind the shutters</h2>
            <div className="crew">
              {crew.map((p, i) => (
                <article key={i}>
                  {p.photo
                    ? <img className="face" src={p.photo} loading="lazy" alt={p.name} />
                    : <div className="face" style={{ background: p.shop === 'uscl' ? '#0d5c48' : paint(p.shop).bg, color: p.shop === 'uscl' ? '#fff0d6' : paint(p.shop).ink }}>{draft && 'Photo'}</div>}
                  <h3 className="h3" style={{ fontSize: 32 }}>{draft ? <span className="gap">{p.name}</span> : p.name}</h3>
                  <p style={{ fontWeight: 700 }}>{p.role}</p>
                  <p>{draft ? <span className="gap">{p.line}</span> : p.line}</p>
                </article>
              ))}
            </div>
          </div></section>
        )}

        <section id="contact" style={{ background: 'var(--mustard)', color: 'var(--maroon)' }}>
          <div className="in pad" style={{ display: 'flex', flexWrap: 'wrap', gap: '36px 72px', alignItems: 'flex-end', justifyContent: 'space-between' }}>
            <div style={{ flex: '1 1 460px', minWidth: 0 }}>
              <h2 className="h2">Tell us what you&apos;re playing for</h2>
              <p style={{ margin: '18px 0 26px', maxWidth: 480 }}>A new bat, a kit for the team or a league to launch. Send a message and the right person will reply.</p>
              <a className="btn" href={messageLink('Hi Urban Sports, ')} style={{ background: 'var(--maroon)', color: 'var(--cream)' }}>{chatApp === 'WhatsApp' ? 'Message us on WhatsApp' : 'Email us'}</a>
            </div>
            <address style={{ flex: '0 1 340px', fontStyle: 'normal', display: 'grid', justifyItems: 'start' }}>
              {contactLines}
              <Gap show={missing.length > 0}>{missing.join(', ')}</Gap>
            </address>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
