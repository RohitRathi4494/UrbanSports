import { useId } from 'react';

export const COLOURS = [
  ['Mustard', '#f2b632'], ['White', '#fbf6ea'], ['Green', '#14705c'], ['Orange', '#dc4a1e'], ['Red', '#b3182d'],
  ['Magenta', '#b8265a'], ['Sky', '#3f9bd8'], ['Navy', '#1c2660'], ['Black', '#17171c'],
] as const;
export const PATTERNS = ['Plain', 'Stripes', 'Hoops', 'Sash', 'Halves', 'Shoulders'] as const;
export type Pattern = (typeof PATTERNS)[number];
export interface Design { team: string; base: string; second: string; pattern: Pattern }

const light = (hex: string) => {
  const n = parseInt(hex.slice(1), 16);
  return (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) > 140;
};
const BODY = 'M104 14 28 52 4 112l48 22 24-30v154h148V104l24 30 48-22-24-60-76-38q-46 18-92 0z';

function Pattern2({ kind, fill }: { kind: Pattern; fill: string }) {
  switch (kind) {
    case 'Stripes': return <g fill={fill}>{[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <path key={i} d={`M${10 + i * 38} 0h12v270h-12z`} />)}</g>;
    case 'Hoops': return <g fill={fill}>{[0, 1, 2, 3].map((i) => <path key={i} d={`M0 ${60 + i * 56}h300v20H0z`} />)}</g>;
    case 'Sash': return <path fill={fill} d="M60 0h62l130 270h-62z" />;
    case 'Halves': return <path fill={fill} d="M150 0h150v270H150z" />;
    case 'Shoulders': return <path fill={fill} d="M0 0h300v140l-72-42q-78 34-156 0L0 140z" />;
    default: return null;
  }
}

/** One jersey, seen from the front (team name) or the back (player name and number). */
export default function Jersey({ design, name = '', number = '', front, label }: { design: Design; name?: string; number?: string; front?: boolean; label: string }) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '');
  const ink = light(design.base) ? '#17171c' : '#ffffff';
  const edge = { fill: ink, stroke: design.base, strokeWidth: 7, paintOrder: 'stroke' as const, strokeLinejoin: 'round' as const };
  const fit = (text: string, most: number, width: number) => Math.min(most, width / Math.max(1, text.length * 0.62));
  const team = design.team.toUpperCase(), who = name.toUpperCase();
  return (
    <svg role="img" aria-label={label} viewBox="0 0 300 270">
      <defs><clipPath id={id}><path d={BODY} /></clipPath></defs>
      <g clipPath={`url(#${id})`}>
        <path fill={design.base} d="M0 0h300v270H0z" />
        <Pattern2 kind={design.pattern} fill={design.second} />
        <path fill="#000" opacity=".1" d="M76 104v154h16V96zM224 104v154h-16V96z" />
      </g>
      <path fill="none" stroke={design.pattern === 'Plain' ? design.second : ink} strokeWidth="6" d="M104 14q46 18 92 0M9 106l46 21M291 106l-46 21" />
      <g textAnchor="middle" fontFamily="var(--font-yatra)">
        {front
          ? <><text x="150" y="128" fontSize={fit(team, 34, 140)} {...edge}>{team}</text><text x="150" y="196" fontSize="56" {...edge}>{number}</text></>
          : <><text x="150" y="82" fontSize={fit(who, 27, 136)} {...edge}>{who}</text><text x="150" y="204" fontSize={number.length > 2 ? 84 : 116} {...edge}>{number}</text></>}
      </g>
    </svg>
  );
}
