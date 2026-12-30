import Link from 'next/link';
import Header from '@/components/site/Header';

export default function NotFound() {
  return (
    <div className="site"><Header /><main id="main" className="in pad" style={{ minHeight: '70svh' }}>
      <h1 className="h1">That page isn’t here</h1>
      <p style={{ margin: '16px 0 26px' }}>The address may have changed. Start from the home page.</p>
      <Link className="btn" href="/">Go to the home page</Link>
    </main></div>
  );
}
