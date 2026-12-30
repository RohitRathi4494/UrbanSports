import Link from 'next/link';
import type { Item } from '@/lib/catalog';
import { formatPrice } from '@/lib/utils';
import AddToCart from './AddToCart';
import Photo from './Photo';

export const cartItem = (p: Item) => ({ product_id: p.id, slug: p.slug, name: p.name, image: p.images[0] ?? '', category: p.category, price: p.price });

export function Price({ item }: { item: Pick<Item, 'price' | 'mrp'> }) {
  return <p className="price">{formatPrice(item.price)}{item.mrp > item.price && <s><span className="sr-only">MRP </span>{formatPrice(item.mrp)}</s>}</p>;
}

export default function Goods({ items }: { items: Item[] }) {
  return (
    <ul className="goods">
      {items.map((p) => (
        <li key={p.id}><article className="good">
          <Photo src={p.images[0]} name={p.name} category={p.category} />
          <h3><Link href={`/shop/product/${p.slug}`}>{p.name}</Link></h3>
          <Price item={p} />
          <AddToCart item={cartItem(p)} stock={p.stock} />
        </article></li>
      ))}
    </ul>
  );
}
