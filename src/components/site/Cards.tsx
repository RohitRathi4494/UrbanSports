import { SHOPS } from '@/lib/site';
import { Colour, Cutout } from './Cutout';
import ShopLink from './ShopLink';

/** The four businesses. Swiped sideways on a phone, side by side on a wide screen. */
export default function Cards() {
  return (
    <ul className="cards">
      {SHOPS.map((s) => (
        <li key={s.id}>
          <ShopLink shop={s.id} className={`way on-${s.tone}`}>
            <Colour shop={s.id} />
            <span className="way-text"><b>{s.name}</b><span>{s.line}</span></span>
            <Cutout shop={s.id} alt="" />
          </ShopLink>
        </li>
      ))}
    </ul>
  );
}
