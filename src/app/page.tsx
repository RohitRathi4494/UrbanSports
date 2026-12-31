import type { ReactNode } from 'react';
import Link from 'next/link';
import Cards from '@/components/site/Cards';
import Footer from '@/components/site/Footer';
import Gap from '@/components/site/Gap';
import Header from '@/components/site/Header';
import { getDelivery } from '@/lib/catalog';
import ShopLink from '@/components/site/ShopLink';
import { chatApp, contact, formatPhone, isLive, LEAGUES, messageLink, PARTNERS, people, SITE_URL, story } from '@/lib/site';

export const revalidate = 300;
const draftPeople: typeof people = ['the Shop', 'Sportswear', 'the Auction House', 'USCL'].map((r) => ({ name: 'Name', role: `Runs ${r}`, line: 'One line about them', photo: '', shop: 'shop' }));

export default async function Home() {
  const delivery = await getDelivery().catch(() => null);
  const FAQ: [string, ReactNode][] = [
    ['How do I order jerseys for my team?', <>Pick a design and colours on the <Link href="/sportswear">Sportswear page</Link>, add the names and numbers, and send it to us. We reply with a price and a delivery date before anything is made.</>],
    ['Do you deliver gear, and what does it cost?', <>Yes. {delivery ? `Delivery is ₹${delivery.charge}, and free on orders of ₹${delivery.freeAbove.toLocaleString('en-IN')} or more.` : 'The delivery charge is shown in your cart before you order.'} We confirm the date with you when we confirm the order.</>],
    ['Do I pay on the website?', 'No. Place the order first. We check the stock and agree delivery and payment with you directly.'],
    ['How do I book an auction for my league?', <>Send us the date and the number of teams. We show you the portal, give you a price and set up your league’s website. You can <Link href="/auction-house">try a short auction</Link> now.</>],
    ['Can my company sponsor USCL?', <>Yes, there are places for sponsors and partners. Write to <a href={`mailto:${contact.email}`}>{contact.email}</a> and we will send you the options.</>],
  ];
  const crew = people.length ? people : isLive ? [] : draftPeople;
  const draft = !people.length;
  const sections: [string, string][] = [['about', 'About us'], ['offer', 'What we do'], ['work', 'Partners'], ...(crew.length ? [['people', 'Our people'] as [string, string]] : []), ['faq', 'Questions'], ['contact', 'Contact']];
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
      <main id="main" style={{ viewTransitionName: 'page-home' }}>
        <section className="lead">
          <picture>
            <source media="(max-width: 760px), (max-aspect-ratio: 1/1)" srcSet="/photos/hero-phone.webp" width={1100} height={1626} />
            <img src="/photos/hero-2600.webp" width={2600} height={1469} fetchPriority="high" alt="The winning team in Urban Sports jerseys, cheering around the league trophy" />
          </picture>
          <div className="in lead-text">
            <h1 className="h1">Everything your team needs to play cricket</h1>
            <div><p>Gear, team kit, league websites and live player auctions, from Gurugram.</p>
              <div className="btns"><a className="btn" href="#offer">See what we do</a><ShopLink shop="shop" className="btn line">Open the shop</ShopLink></div></div>
          </div>
        </section>

        <section id="about" className="in pad">
          <div className="two">
            <h2 className="h2">We run a league ourselves, so we know what yours needs</h2>
            <div className="prose">
              <p>Urban Sports Studio is a cricket business in Gurugram. We sell gear, make sportswear for teams, build league websites and run live player auctions.</p>
              <p>We use all of it in our own league, USCL, where every squad was picked at an auction on our portal.</p>
              {story.map((p) => <p key={p}>{p}</p>)}
              <Gap show={!story.length}>your story: the year you started, who started it, and why</Gap>
            </div>
          </div>
          <dl className="numbers">
            <div><dt>leagues we work with</dt><dd>3</dd></div>
            <div><dt>franchises in those leagues</dt><dd>39</dd></div>
            <div><dt>seasons of our own league, USCL</dt><dd>2</dd></div>
          </dl>
        </section>

        <section id="offer" className="black pad">
          <h2 className="h2 in">What we do</h2>
          <Cards />
        </section>

        <section className="in pad">
          <div className="den black">
            <div><h2 className="h2">Our home ground is Champions Den</h2>
              <p>USCL plays T20 cricket here, at Bandhwari in Gurugram. Fourteen franchises, now in Season 2, with places for sponsors and partners.</p>
              <ShopLink shop="uscl" className="btn">Go to the USCL website</ShopLink></div>
            <img src="/photos/ground.webp" loading="lazy" alt="Champions Den cricket ground under floodlights, with the league crest on the outfield" />
          </div>
        </section>

        <section id="work" className="black"><div className="in pad">
          <h2 className="h2">Our partners</h2>
          <ul className="partners">{PARTNERS.map((p) => <li key={p.name}><a href={p.href}><img src={p.logo} width={p.size[0]} height={p.size[1]} loading="lazy" alt="" /><b>{p.name}</b></a></li>)}</ul>
        </div></section>

        <section className="white"><div className="in pad">
          <h2 className="h2">What we built for them</h2>
          <div className="works">{LEAGUES.map((l) => <a key={l.name} href={l.href}><img src={l.image} loading="lazy" width={1264} height={790} alt="" /><h3 className="h4">{l.name}</h3><p>{l.note}</p></a>)}</div>
        </div></section>

        {crew.length > 0 && (
          <section id="people"><div className="in pad">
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

        <section id="faq" className="white"><div className="in pad faq">
          <div><h2 className="h2">Questions people ask</h2>
            {FAQ.map(([q, a]) => <details key={q} name="faq"><summary>{q}</summary><p>{a}</p></details>)}</div>
          <img src="/photos/team-jerseys.webp" width={690} height={546} loading="lazy" alt="Three players holding up yellow and green jerseys with their names and numbers" />
        </div></section>

        <section id="contact" className="lime"><div className="in pad two">
          <div><h2 className="h2">Tell us what you’re playing for</h2>
            <p style={{ margin: '18px 0 26px', maxWidth: 480 }}>A new bat, a kit for the team or a league to launch. Send a message and the right person will reply.</p>
            <a className="btn" href={messageLink('Hi Urban Sports, ')}>{chatApp === 'WhatsApp' ? 'Message us on WhatsApp' : 'Email us'}</a></div>
          <address>{contactLines}<Gap show={missing.length > 0}>{missing.join(', ')}</Gap></address>
        </div></section>
      </main>
      <Footer />
    </div>
  );
}
