import type { Metadata } from 'next';
import Gap from '@/components/site/Gap';
import Room from '@/components/site/Room';
import ShopHero from '@/components/site/ShopHero';
import Designer from './Designer';

export const metadata: Metadata = { title: 'Team jerseys and sportswear', description: 'Design your cricket team jersey, add names and numbers, and get a quote. Jerseys, kit bags and merchandise from Urban Sports Studio, Gurugram.', alternates: { canonical: '/sportswear' } };

export default function SportswearPage() {
  return (
    <Room shop="sportswear">
      <ShopHero shop="sportswear" alt="Two players celebrating in navy and orange Urban Sports jerseys" title="Kit your team will want to wear">
        <p>Jerseys, personalised kit bags and merchandise for teams and leagues.<Gap>smallest order, starting price and delivery time</Gap></p>
        <a className="btn" href="#design">Design a jersey</a>
      </ShopHero>
      <div className="in pad" id="design">
        <h2 className="h2" style={{ marginBottom: 36 }}>Pick the colours, add the names</h2>
        <Designer />
      </div>
    </Room>
  );
}
