import { useId } from 'react';
import { SHIELD } from '@/components/site/Logo';

export const COLOURS = [
  ['Navy', '#1b2450'], ['Orange', '#f2601d'], ['Yellow', '#f7d21c'], ['Green', '#12694a'], ['Red', '#c01f30'],
  ['Maroon', '#651a2e'], ['Sky', '#5fb2e6'], ['Royal', '#2348c4'], ['White', '#f6f7f8'], ['Black', '#1a1b1f'],
] as const;
export const PATTERNS = ['Fade', 'Plain', 'Stripes', 'Hoops', 'Sash', 'Halves'] as const;
export type Pattern = (typeof PATTERNS)[number];
export interface Design { team: string; base: string; second: string; pattern: Pattern }

const light = (hex: string) => { const n = parseInt(hex.slice(1), 16); return (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) > 140; };
const BODY = 'M104 24C121 37 179 37 196 24L229 37C235 60 231 96 233 124 235 180 232 250 235 302 206 312 94 312 65 302 68 250 65 180 67 124 69 96 65 60 71 37Z';
const LEFT = 'M71 37C50 46 36 72 27 98 20 119 12 142 7 160 20 170 40 176 56 176 60 158 65 140 67 124 69 96 66 62 71 37Z';
const RIGHT = 'M229 37C250 46 264 72 273 98 280 119 288 142 293 160 280 170 260 176 244 176 240 158 235 140 233 124 231 96 234 62 229 37Z';
const COLLAR = 'M104 24C108 13 116 8 128 6 142 9 158 9 172 6 184 8 192 13 196 24 180 37 166 40 150 52 134 40 120 37 104 24Z';

function Art({ kind, fill, id }: { kind: Pattern; fill: string; id: string }) {
  switch (kind) {
    case 'Fade': return <><path fill={`url(#${id}f)`} d="M60 120h180v195H60z" /><g fill={fill}>{[74, 88, 101, 113, 124, 176, 187, 199, 212, 226].map((x, i) => <path key={x} d={`M${x} ${150 - (i % 3) * 14}h${4 + (i % 3)}V315h-${4 + (i % 3)}z`} opacity=".9" />)}</g></>;
    case 'Stripes': return <g fill={fill}>{[72, 102, 132, 162, 192, 222].map((x) => <path key={x} d={`M${x} 0h12v320h-12z`} />)}</g>;
    case 'Hoops': return <g fill={fill}>{[66, 122, 178, 234, 290].map((y) => <path key={y} d={`M0 ${y}h300v24H0z`} />)}</g>;
    case 'Sash': return <path fill={fill} d="M64 20h58l118 290h-62z" />;
    case 'Halves': return <path fill={fill} d="M150 0h150v320H150z" />;
    default: return null;
  }
}

/** One jersey, seen from the front (team name) or the back (player name and number). */
export default function Jersey({ design, name = '', number = '', front, label }: { design: Design; name?: string; number?: string; front?: boolean; label: string }) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '');
  const ink = light(design.base) ? '#1a1b1f' : '#ffffff';
  const print = { fill: ink, stroke: design.base, strokeWidth: 6, paintOrder: 'stroke' as const, strokeLinejoin: 'round' as const, fontWeight: 800 };
  const fit = (text: string, most: number, width: number) => Math.min(most, width / Math.max(1, text.length * 0.6));
  const team = design.team.toUpperCase(), who = name.toUpperCase();
  return (
    <svg role="img" aria-label={label} viewBox="0 0 300 318">
      <defs>
        <clipPath id={`${id}b`}><path d={BODY} /></clipPath>
        <clipPath id={`${id}a`}><path d={BODY} /><path d={LEFT} /><path d={RIGHT} /></clipPath>
        <linearGradient id={`${id}f`} x2="0" y2="1"><stop stopColor={design.second} stopOpacity="0" /><stop offset="1" stopColor={design.second} stopOpacity=".95" /></linearGradient>
        <linearGradient id={`${id}s`}><stop stopOpacity=".34" /><stop offset=".16" stopOpacity=".04" /><stop offset=".36" stopColor="#fff" stopOpacity=".13" /><stop offset=".6" stopOpacity="0" /><stop offset=".86" stopOpacity=".07" /><stop offset="1" stopOpacity=".38" /></linearGradient>
        <filter id={`${id}n`} x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="3.2" /></filter>
      </defs>
      <path fill={design.second} d={LEFT} /><path fill={design.second} d={RIGHT} />
      <g clipPath={`url(#${id}b)`}><path fill={design.base} d="M0 0h300v320H0z" /><Art kind={design.pattern} fill={design.second} id={id} /></g>
      <path fill={design.base} d="M7 160c13 10 33 16 49 16l2-9c-17-1-35-7-48-15zM293 160c-13 10-33 16-49 16l-2-9c17-1 35-7 48-15z" />
      <g textAnchor="middle" fontFamily="var(--font-archivo)" style={{ fontStretch: '88%' }}>
        {front
          ? <><path transform="translate(136 74) scale(0.0246)" fill={ink} fillRule="evenodd" d={SHIELD} /><text x="150" y="146" fontSize={fit(team, 30, 128)} {...print}>{team}</text><text x="150" y="196" fontSize="44" {...print}>{number}</text></>
          : <><text x="150" y="84" fontSize={fit(who, 24, 124)} {...print}>{who}</text><text x="150" y="196" fontSize={number.length > 2 ? 84 : 116} {...print} style={{ fontStretch: '75%' }}>{number}</text></>}
      </g>
      <g clipPath={`url(#${id}a)`}>
        <path fill={`url(#${id}s)`} d="M60 0h180v320H60z" />
        <g filter={`url(#${id}n)`} fill="none" strokeWidth="5" strokeLinecap="round">
          <path stroke="#000" opacity=".28" d="M71 40C67 70 70 100 66 128M229 40C233 70 230 100 234 128M80 292C100 262 104 232 96 196M218 296C202 268 196 240 206 206M120 306C128 284 128 268 122 250M40 84C38 110 32 132 22 154M260 84C262 110 268 132 278 154" />
          <path stroke="#fff" opacity=".22" d="M88 288C108 258 112 230 104 196M212 290C196 262 190 236 198 206M50 74C48 104 42 130 34 156M250 74C252 104 258 130 266 156M78 48C92 54 108 52 116 48" />
        </g>
        <path fill="none" stroke="#000" strokeOpacity=".25" d="M71 37C66 62 69 96 67 124M229 37C234 62 231 96 233 124" />
      </g>
      <path fill={design.second} d={front ? COLLAR : 'M104 24C108 13 116 8 128 6 142 9 158 9 172 6 184 8 192 13 196 24 179 36 121 36 104 24Z'} />
      <path fill="#000" opacity=".3" d={front ? 'M122 13C140 18 160 18 178 13 170 24 162 30 150 42 138 30 130 24 122 13Z' : 'M118 13C140 19 160 19 182 13 172 8 160 11 150 11 140 11 128 8 118 13Z'} />
    </svg>
  );
}
