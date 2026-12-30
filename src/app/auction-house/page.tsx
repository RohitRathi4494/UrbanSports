import type { Metadata } from 'next';
import Room from '@/components/gali/Room';
import { chatApp, LEAGUES, messageLink } from '@/lib/site';
import Auction from './Auction';

export const metadata: Metadata = { title: 'League websites and player auctions', description: 'A website for your cricket league, online player registration and a live auction portal with a login for every franchise. Used by three leagues.', alternates: { canonical: '/auction-house' } };

const PARTS: [string, string[]][] = [
  ['Before the auction', ['A website in your league’s own colours', 'Player registration with photos and stats', 'You approve players and sort them into categories']],
  ['On the night', ['Your auctioneer calls the bids, the portal keeps every purse right', 'A big screen for the hall and a ticker for the live stream', 'Each franchise logs in to see its purse, squad and wishlist']],
  ['After the hammer', ['Squads go up on your website', 'Fixtures, results and the points table', 'Player and squad lists to download']],
];

export default function AuctionHousePage() {
  const demo = messageLink('Hi Urban Sports, I would like a demo of the auction portal.\nLeague:\nNumber of teams:\nAuction date:', 'Demo auction');
  return (
    <Room shop="auction" image="/gali/auction.webp" alt="Inside the auction room: a bid screen and a podium" at="50% 20%" btn="#ffd654" btnInk="#3a0c10">
      <h1 className="h1">Your league.<br />Your auction night.</h1>
      <p style={{ margin: '16px 0 36px', maxWidth: 600 }}>We build the league website, register the players and run the auction. Here is a small one to play.</p>
      <Auction />
      <section style={{ marginTop: 72 }}>
        <h2 className="h2" style={{ marginBottom: 28 }}>What your league gets</h2>
        <div className="fields" style={{ gap: '36px 40px', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 290px), 1fr))' }}>
          {PARTS.map(([title, points]) => <div key={title}><h3 className="h3" style={{ marginBottom: 14 }}>{title}</h3><ul className="rules">{points.map((p) => <li key={p}>{p}</li>)}</ul></div>)}
        </div>
      </section>
      <section style={{ marginTop: 72 }}>
        <h2 className="h2" style={{ marginBottom: 28 }}>Three leagues already use it</h2>
        <div className="works">{LEAGUES.map((l) => <a key={l.name} href={l.href}><img src={l.image} loading="lazy" width={1264} height={790} alt="" /><h3 className="h3" style={{ fontSize: 28 }}>{l.name}</h3><p>{l.note}</p></a>)}</div>
      </section>
      <section className="two" style={{ marginTop: 72 }}>
        <h2 className="h2">When is your auction?</h2>
        <div><p style={{ marginBottom: 20 }}>Tell us the date and the number of teams. We&apos;ll show you the real portal and give you a price.</p><a className="btn" href={demo}>Book a demo on {chatApp}</a></div>
      </section>
    </Room>
  );
}
