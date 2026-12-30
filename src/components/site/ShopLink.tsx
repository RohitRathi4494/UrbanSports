import Link from 'next/link';
import type { CSSProperties, ReactNode } from 'react';
import { SHOPS, shopIndex, type ShopId } from '@/lib/site';

/** A link to one of the four businesses. The league is a separate website, so it gets a plain link. */
export default function ShopLink({ shop, children, ...rest }: { shop: ShopId; children: ReactNode; className?: string; style?: CSSProperties; 'aria-current'?: 'page' }) {
  const { href } = SHOPS[shopIndex(shop)];
  return shop === 'uscl' ? <a href={href} {...rest}>{children}</a> : <Link href={href} {...rest}>{children}</Link>;
}
