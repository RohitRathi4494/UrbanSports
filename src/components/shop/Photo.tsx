/** Cloudinary resizes and picks the best format when asked in the address. Other links are used as they are. */
const sized = (url: string, w: number) =>
  /^https:\/\/res\.cloudinary\.com\/[^/]+\/image\/upload\//.test(url) ? url.replace('/upload/', `/upload/f_auto,q_auto,c_limit,w_${w}/`) : url;

export default function Photo({ src, name, category, width = 600, eager }: { src?: string; name: string; category?: string; width?: number; eager?: boolean }) {
  if (!src) return <div className="pic none"><span>{category || name}</span>{width > 200 && <small>Photo on its way</small>}</div>;
  return <div className="pic"><img src={sized(src, width)} alt={name} loading={eager ? 'eager' : 'lazy'} /></div>;
}
