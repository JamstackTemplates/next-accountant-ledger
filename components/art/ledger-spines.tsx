import { ART } from './bankers-lamp';

const spines = [
  { w: 44, h: 250, fill: '#22325a', label: 'TAX' },
  { w: 52, h: 270, fill: '#1f4a3b', label: 'BOOKS' },
  { w: 40, h: 236, fill: '#6b2622', label: 'ADVICE' },
  { w: 48, h: 260, fill: '#2e3f6b', label: 'PAYROLL' },
];

/** A row of bound ledgers on a shelf, for the Services page head. Decorative. */
export function LedgerSpines({ width = 260, className = '' }: { width?: number; className?: string }) {
  let x = 10;
  return (
    <svg viewBox="0 0 260 300" width={width} height={Math.round((width * 300) / 260)} fill="none" aria-hidden="true" className={className}>
      <rect x="0" y="282" width="260" height="14" fill="#4a2f1c" stroke={ART.ink} strokeWidth="1.5" />
      {spines.map(s => {
        const sx = x;
        x += s.w + 4;
        const top = 282 - s.h;
        return (
          <g key={s.label}>
            <rect x={sx + 3} y={top + 3} width={s.w} height={s.h} fill="#000" opacity="0.3" />
            <rect x={sx} y={top} width={s.w} height={s.h} fill={s.fill} stroke={ART.ink} strokeWidth="1.5" />
            {[18, 24, s.h - 24, s.h - 18].map(dy => (
              <line key={dy} x1={sx + 5} y1={top + dy} x2={sx + s.w - 5} y2={top + dy} stroke={ART.brass} strokeWidth={dy === 18 || dy === s.h - 18 ? 2.5 : 1} />
            ))}
            <rect x={sx + 7} y={top + 44} width={s.w - 14} height="110" fill="#000" opacity="0.22" stroke={ART.brass} strokeWidth="1" />
            <text transform={`translate(${sx + s.w / 2 + 4} ${top + 99}) rotate(-90)`} textAnchor="middle" fontFamily="'IBM Plex Mono', monospace" fontSize="12" letterSpacing="2" fill={ART.brassLight}>
              {s.label}
            </text>
          </g>
        );
      })}
      <g transform="rotate(14 236 282)">
        <rect x="214" y="40" width="40" height="242" fill="#1f4a3b" stroke={ART.ink} strokeWidth="1.5" />
        <line x1="219" y1="58" x2="249" y2="58" stroke={ART.brass} strokeWidth="2.5" />
        <line x1="219" y1="264" x2="249" y2="264" stroke={ART.brass} strokeWidth="2.5" />
      </g>
    </svg>
  );
}
