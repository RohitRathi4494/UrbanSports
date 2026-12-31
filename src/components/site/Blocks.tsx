import { SHOPS } from '@/lib/site';
import { Colour, Cutout } from './Cutout';
import ShopLink from './ShopLink';

/** Four colours, four ways in. Rows on a phone, columns on a wide screen. */
export default function Blocks() {
  return (
    <section className="open">
      <h1 className="h1">Everything your team needs to play cricket</h1>
      <ul className="blocks" aria-label="What we do">
        {SHOPS.map((s) => (
          <li key={s.id}>
            <ShopLink shop={s.id} className={`block on-${s.tone}`}>
              <Colour shop={s.id} />
              <span className="block-text"><b>{s.name}</b><span>{s.line}</span></span>
              <Cutout shop={s.id} alt="" />
            </ShopLink>
          </li>
        ))}
      </ul>
    </section>
  );
}
