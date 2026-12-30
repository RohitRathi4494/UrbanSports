import type { ReactNode } from 'react';
import Link from 'next/link';
import Footer from '@/components/site/Footer';
import Gap from '@/components/site/Gap';
import Header from '@/components/site/Header';
import Page from '@/components/site/Page';
import Panels from '@/components/site/Panels';
import ShopLink from '@/components/site/ShopLink';
import { chatApp, contact, formatPhone, isLive, LEAGUES, messageLink, people, SITE_URL, story } from '@/lib/site';

const GEAR = [
  ['Bats', 'bats', 'bat'], ['Pads', 'pads', 'pads'], ['Gloves', 'gloves', 'gloves'], ['Helmets', 'helmet', 'helmet'], ['Kit bags', 'kit-bag', 'bag'], ['Balls', 'ball', 'ball'],
];
export const CRESTS: [string, string][] = [
  ['Bengal Tigers', 'bt'], ['Chennai Thalaiva', 'ct'], ['Delhi Devil', 'ddd'], ['Doon Druks', 'dd'], ['Dubai Vipers', 'dv'], ['Gurugram Spartans', 'gs'], ['Haryana Bulls', 'hb'],
  ['J&K Brocode', 'jk'], ['Japani Tsunami', 'jt'], ['Lucknow Lagers', 'll'], ['Mirzapur Officer Choice', 'moc'], ['Punjab Royals', 'pr'], ['Royal Challengers Gurgaon', 'rcg'], ['Texas Gladiatorz', 'tg'],
];
const draftPeople: typeof people = ['the Shop', 'Sportswear', 'the Auction House', 'USCL'].map((r) => ({ name: 'Name', role: `Runs ${r}`, line: 'One line about them', photo: '', shop: 'shop' }));

export default function Home() {
  const crew = people.length ? people : isLive ? [] : draftPeople;
  const draft = !people.length;
  const sections: [string, string][] = [['about', 'About us'], ['offer', 'What we do'], ['work', 'Our work'], ...(crew.length ? [['people', 'Our people'] as [string, string]] : []), ['contact', 'Contact']];
  const missing = [!contact.whatsapp && 'WhatsApp number', !contact.instagram && 'Instagram', !contact.address && 'address'].filter(Boolean);
  const schema = {
    '@context': 'https://schema.org', '@type': 'SportsActivityLocation', name: 'Urban Sports Studio', url: SITE_URL, image: `${SITE_URL}/opengraph-image.jpg`, logo: `${SITE_URL}/logo.webp`,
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
      <Page><main id="main">
        <section className="first">
          <div className="first-text"><h1 className="h1">Everything your team needs to play cricket</h1></div>
          <Panels />
        </section>

        <section id="about">
          <div className="in pad two">
            <h2 className="h2">We run a league ourselves, so we know what yours needs</h2>
            <div className="prose">
              <p>Urban Sports Studio is a cricket business in Gurugram. We sell gear, make sportswear for teams, build league websites and run live player auctions.</p>
              <p>We use all of it in our own league. USCL is in its second season with 14 franchises, and every squad was picked at an auction on our portal.</p>
              {story.map((p) => <p key={p}>{p}</p>)}
              <Gap show={!story.length}>your story: the year you started, who started it, and why</Gap>
            </div>
          </div>
          <div className="grow"><img src="/photos/champions-1200.webp" srcSet="/photos/champions-1200.webp 1200w, /photos/champions-2400.webp 2400w" sizes="100vw" width={2400} height={1347} loading="lazy" alt="The winning team in Urban Sports jerseys, lifting the league trophy" /></div>
        </section>

        <section id="offer" className="in pad">
          <h2 className="h2">One player, one team or a whole league</h2>

          <article className="offer">
            <div><h3 className="h3">Sportswear with your names on it</h3>
              <p>Jerseys with names and numbers, personalised kit bags, and merchandise for whole leagues. Design one now and send it to us for a price.</p>
              <ShopLink shop="sportswear" className="btn">Design a jersey</ShopLink></div>
            <img src="/photos/team-jerseys.webp" width={690} height={546} loading="lazy" alt="Three players holding up yellow and green jerseys with their names and numbers" />
          </article>

          <article className="gear">
            <div className="between"><div><h3 className="h3">Gear from the brands you play with</h3><p>We customise it for your side too.</p></div><ShopLink shop="shop" className="btn">Open the shop</ShopLink></div>
            <ul>{GEAR.map(([name, file, q]) => <li key={name}><Link href={`/shop/products?q=${q}`}><img src={`/photos/${file}.webp`} loading="lazy" alt="" /><b>{name}</b></Link></li>)}</ul>
          </article>
        </section>

        <section className="navy"><div className="in pad">
          <div className="between"><div><h3 className="h2">Auction night, run properly</h3><p>A website for your league, online player registration, and a live auction with a login for every franchise. These 14 teams picked their squads on it.</p></div><ShopLink shop="auction" className="btn">Try a live auction</ShopLink></div>
          <ul className="crests">{CRESTS.map(([name, file]) => <li key={file}><img src={`/crests/${file}.webp`} loading="lazy" alt={name} /></li>)}</ul>
        </div></section>

        <section className="ground">
          <img src="/photos/ground.webp" loading="lazy" alt="Champions Den cricket ground under floodlights, with the league crest on the outfield" />
          <div className="in"><h3 className="h2">Our own league, USCL</h3><p>T20 cricket at Champions Den, Bandhwari. Fourteen franchises, now in Season 2, with places for sponsors and partners.</p><ShopLink shop="uscl" className="btn">Go to the USCL website</ShopLink></div>
        </section>

        <section id="work" className="in pad">
          <h2 className="h2">Three leagues, 39 franchises</h2>
          <div className="works">{LEAGUES.map((l) => <a key={l.name} href={l.href}><img src={l.image} loading="lazy" width={1264} height={790} alt="" /><h3 className="h4">{l.name}</h3><p>{l.note}</p></a>)}</div>
        </section>

        {crew.length > 0 && (
          <section id="people" className="sky"><div className="in pad">
            <h2 className="h2">The people you’ll talk to</h2>
            <div className="crew">
              {crew.map((p, i) => (
                <article key={i}>
                  {p.photo ? <img className="face" src={p.photo} loading="lazy" alt={p.name} /> : <div className="face">{draft && 'Photo'}</div>}
                  <h3 className="h4">{draft ? <span className="gap">{p.name}</span> : p.name}</h3>
                  <p><b>{p.role}</b></p>
                  <p>{draft ? <span className="gap">{p.line}</span> : p.line}</p>
                </article>
              ))}
            </div>
          </div></section>
        )}

        <section id="contact" className="orange"><div className="in pad two">
          <div><h2 className="h2">Tell us what you’re playing for</h2>
            <p style={{ margin: '18px 0 26px', maxWidth: 480 }}>A new bat, a kit for the team or a league to launch. Send a message and the right person will reply.</p>
            <a className="btn" href={messageLink('Hi Urban Sports, ')}>{chatApp === 'WhatsApp' ? 'Message us on WhatsApp' : 'Email us'}</a></div>
          <address>{contactLines}<Gap show={missing.length > 0}>{missing.join(', ')}</Gap></address>
        </div></section>
      </main></Page>
      <Footer />
    </div>
  );
}
