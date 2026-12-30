export default function Search({ q }: { q?: string }) {
  return (
    <form action="/shop/products" role="search" style={{ display: 'flex', gap: 10, maxWidth: 560, alignItems: 'flex-end' }}>
      <label className="field" style={{ flex: 1, minWidth: 0 }}><span className="sr-only">Search the shop</span><input type="search" name="q" defaultValue={q} placeholder="Search the shop" maxLength={80} /></label>
      <button className="btn">Search</button>
    </form>
  );
}
