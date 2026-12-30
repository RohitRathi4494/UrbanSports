import Link from 'next/link';
import Header from '@/components/gali/Header';

export default function NotFound() {
  return (
    <div className="site"><Header /><main id="main" className="in pad" style={{ minHeight: '70svh' }}>
      <h1 className="h1">This shutter is painted on</h1>
      <p style={{ margin: '16px 0 26px' }}>There is no page at this address.</p>
      <Link className="btn" href="/">Back to the gali</Link>
    </main></div>
  );
}
