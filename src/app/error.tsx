'use client';

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <main className="site in pad" style={{ minHeight: '70svh' }}>
      <h1 className="h2">This page didn’t load</h1>
      <p style={{ margin: '16px 0 26px' }}>The problem is on our side. Your cart is saved.</p>
      <button type="button" className="btn" onClick={reset}>Try again</button>
    </main>
  );
}
