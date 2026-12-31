import type { Metadata } from 'next';
import Room from '@/components/site/Room';
import ShopHero from '@/components/site/ShopHero';
import { chatApp, LEAGUES, messageLink } from '@/lib/site';
import Auction from './Auction';

export const metadata: Metadata = { title: 'League websites and player auctions', description: 'A website for your cricket league, online player registration and a live auction portal with a login for every franchise. Used by three leagues.', alternates: { canonical: '/auction-house' } };

const PARTS: [string, string[]][] = [
  ['Before the auction', ['A website in your league’s own colours', 'Player registration with photos and stats', 'You approve players and sort them into categories']],
  ['On the night', ['Your auctioneer calls the bids, the portal keeps every purse right', 'A big screen for the hall and a ticker for the live stream', 'Each franchise logs in to see its purse, squad and wishlist']],
  ['After the auction', ['Squads go up on your website', 'Fixtures, results and the points table', 'Player and squad lists to download']],
];

export default function AuctionHousePage() {
  const demo = messageLink('Hi Urban Sports, I would like a demo of the auction portal.\nLeague:\nNumber of teams:\nAuction date:', 'Demo auction');
  return (
    <Room shop="auction">
      <ShopHero shop="auction" alt="Logos of the BPCCL, LPL and USCL cricket leagues" title="Your league’s auction, run live">
        <p>We build the league website, register the players and run the auction on the night. USCL picked all 14 of its squads on it.</p>
        <a className="btn" href="#play">Play a short auction</a>
      </ShopHero>
      <div className="in" id="play" style={{ paddingTop: 'clamp(40px, 6vw, 80px)' }}><Auction /></div>
      <section className="in pad">
        <h2 className="h2" style={{ marginBottom: 36 }}>What your league gets</h2>
        <div className="fields" style={{ gap: '36px 48px', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 290px), 1fr))' }}>
          {PARTS.map(([title, points]) => <div key={title}><h3 className="h3" style={{ marginBottom: 16 }}>{title}</h3><ul className="rules">{points.map((p) => <li key={p}>{p}</li>)}</ul></div>)}
        </div>
      </section>
      <section className="black"><div className="in pad two">
        <h2 className="h2">When is your auction?</h2>
        <div><p style={{ marginBottom: 20 }}>Tell us the date and the number of teams. We’ll show you the real portal and give you a price.</p><a className="btn" href={demo}>Book a demo on {chatApp}</a></div>
      </div></section>
      <section className="in pad">
        <h2 className="h2">Leagues we built it for</h2>
        <div className="works">{LEAGUES.map((l) => <a key={l.name} href={l.href}><img src={l.image} loading="lazy" width={1264} height={790} alt="" /><h3 className="h4">{l.name}</h3><p>{l.note}</p></a>)}</div>
      </section>
    </Room>
  );
}
