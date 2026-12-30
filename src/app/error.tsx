'use client';

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <main className="site in pad" style={{ minHeight: '70svh' }}>
      <h1 className="h2">The lights went out</h1>
      <p style={{ margin: '16px 0 26px' }}>Something went wrong on our side. Your cart is safe.</p>
      <button type="button" className="btn" onClick={reset}>Try again</button>
    </main>
  );
}
