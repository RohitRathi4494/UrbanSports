'use client';

import { useState } from 'react';
import Photo from './Photo';

export default function Gallery({ images, name, category }: { images: string[]; name: string; category: string }) {
  const [at, setAt] = useState(0);
  return (
    <div>
      <Photo src={images[at]} name={name} category={category} width={1100} eager />
      {images.length > 1 && (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 12 }}>
          {images.map((src, i) => (
            <button key={src} type="button" aria-label={`Photo ${i + 1}`} aria-pressed={i === at} onClick={() => setAt(i)} style={{ width: 76, padding: 0, border: `4px solid ${i === at ? '#5c0d13' : 'transparent'}`, borderRadius: 8, background: 'none' }}><Photo src={src} name="" width={160} /></button>
          ))}
        </div>
      )}
    </div>
  );
}
