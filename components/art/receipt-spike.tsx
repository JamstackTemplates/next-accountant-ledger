import type { ReactNode } from 'react';
import { ART } from './bankers-lamp';

/** Brass receipt spike with three curling receipts. Drawn 200 × 260. Decorative. */
export function ReceiptSpike({ size = 200, className = '' }: { size?: number; className?: string }) {
  const o = { stroke: ART.ink, strokeWidth: 1.8, strokeLinejoin: 'round' as const };
  const receipt = (d: string, lines: number[], extra?: ReactNode) => (
    <>
      <path d={d} fill={ART.paperShade} transform="translate(3 3)" />
      <path d={d} fill={ART.paper} {...o} />
      {lines.map(y => (
        <line key={y} x1="66" y1={y} x2="134" y2={y} stroke={ART.rule} strokeWidth="2" />
      ))}
      {extra}
    </>
  );
  return (
    <svg viewBox="0 0 200 260" width={size} height={Math.round((size * 260) / 200)} fill="none" aria-hidden="true" className={className}>
      <ellipse cx="100" cy="246" rx="80" ry="10" fill="#000" opacity="0.2" />
      <path d="M30 240 C30 226 60 220 100 220 C140 220 170 226 170 240 Z" fill={ART.brass} {...o} />
      <path d="M50 232 C70 228 130 228 150 232" stroke={ART.brassLight} strokeWidth="2.5" strokeLinecap="round" />
      <line x1="100" y1="222" x2="100" y2="22" stroke="#7c8799" strokeWidth="4" />
      <path d="M96 30 L100 10 L104 30 Z" fill="#7c8799" {...o} strokeWidth={1.2} />
      <g transform="rotate(-6 100 180)">{receipt('M50 150 L150 146 L152 206 C120 212 80 200 48 208 Z', [164, 176, 188])}</g>
      <g transform="rotate(9 100 120)">{receipt('M52 92 L148 88 L150 146 C118 152 82 142 50 150 Z', [106, 118, 130])}</g>
      <g transform="rotate(-12 100 70)">
        {receipt('M48 36 L152 32 L150 92 C120 98 80 88 46 96 Z', [50], (
          <>
            <text x="64" y="76" fontFamily="'IBM Plex Mono', monospace" fontSize="15" fontWeight="500" fill={ART.ink}>£275</text>
            <line x1="64" y1="82" x2="108" y2="82" stroke={ART.red} strokeWidth="1.5" />
            <line x1="64" y1="86" x2="108" y2="86" stroke={ART.red} strokeWidth="1.5" />
          </>
        ))}
      </g>
    </svg>
  );
}
