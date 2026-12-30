import type { Metadata } from 'next';
import Gap from '@/components/gali/Gap';
import Room from '@/components/gali/Room';
import Designer from './Designer';

export const metadata: Metadata = { title: 'Team jerseys and sportswear', description: 'Design your cricket team jersey, add names and numbers, and get a quote. Jerseys, kit bags and merchandise from Urban Sports Studio, Gurugram.', alternates: { canonical: '/sportswear' } };

export default function SportswearPage() {
  return (
    <Room shop="sportswear" image="/gali/sportswear.webp" alt="Inside the sportswear shop: jerseys on a rail" at="50% 35%" btn="#fff0d6" btnInk="#5c0a2c">
      <h1 className="h1">Put your name on it</h1>
      <p style={{ margin: '16px 0 40px', maxWidth: 560 }}>Pick the colours, type the names and see your team in kit. Jerseys, personalised kit bags and merchandise for teams and leagues.<Gap>smallest order, starting price and delivery time</Gap></p>
      <Designer />
    </Room>
  );
}
