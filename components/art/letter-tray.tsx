import { ART } from './bankers-lamp';

/**
 * A brass wire letter tray holding a sealed envelope addressed to the practice and a fee note.
 * Drawn 360 × 260. Decorative unless a label is given.
 */
export function LetterTray({ size, className = '' }: { size?: number; className?: string }) {
  const o = { stroke: ART.ink, strokeWidth: 2, strokeLinejoin: 'round' as const };
  return (
    <svg
      viewBox="0 0 360 260"
      width={size}
      height={size ? Math.round((size * 260) / 360) : undefined}
      fill="none"
      aria-hidden="true"
      className={`lamp-art ${className}`}
    >
      {/* Shadow on the desk */}
      <ellipse cx="180" cy="242" rx="170" ry="12" fill="#000000" opacity="0.18" />

      {/* Back wire of the tray */}
      <path d="M30 120 L330 120" stroke={ART.brassDeep} strokeWidth="4" strokeLinecap="round" />

      {/* Fee note, standing up at the back */}
      <g transform="rotate(-6 150 120)">
        <rect x="70" y="36" width="170" height="150" fill={ART.paperShade} transform="translate(3 3)" />
        <rect x="70" y="36" width="170" height="150" fill={ART.paper} {...o} />
        <path d="M70 36 h170" stroke={ART.ink} strokeWidth="2" strokeDasharray="3 4" />
        <text x="86" y="64" fontFamily="'Young Serif', Georgia, serif" fontSize="15" fill={ART.ink}>Fee note</text>
        {[82, 100, 118].map(y => (
          <line key={y} x1="86" y1={y} x2="224" y2={y} stroke={ART.rule} strokeWidth="1.5" />
        ))}
        <text x="224" y="150" textAnchor="end" fontFamily="'IBM Plex Mono', monospace" fontSize="20" fontWeight="500" fill={ART.ink}>£165</text>
        <line x1="166" y1="156" x2="224" y2="156" stroke={ART.red} strokeWidth="1.5" />
        <line x1="166" y1="160" x2="224" y2="160" stroke={ART.red} strokeWidth="1.5" />
      </g>

      {/* Envelope, addressed and sealed */}
      <g transform="rotate(4 200 150)">
        <rect x="110" y="88" width="210" height="128" fill={ART.paperShade} transform="translate(3 3)" />
        <rect x="110" y="88" width="210" height="128" fill="#fdf9ee" {...o} />
        <path d="M110 90 L215 160 L320 90" {...o} />
        <path d="M110 214 L184 150 M320 214 L246 150" stroke={ART.ink} strokeWidth="1.2" opacity="0.4" />
        <circle cx="215" cy="160" r="15" fill={ART.red} {...o} />
        <path d="M207 160 h16 M215 152 v16" stroke="#f6c9c3" strokeWidth="2" strokeLinecap="round" />
        <rect x="284" y="98" width="26" height="30" fill={ART.green} {...o} strokeWidth={1.5} />
        <path d="M288 102 h18 v22 h-18 z" stroke="#8fdcb5" strokeWidth="1" strokeDasharray="2 2" />
      </g>

      {/* Front of the wire tray */}
      <path d="M18 132 L42 236 H318 L342 132" fill="none" stroke={ART.brass} strokeWidth="6" strokeLinejoin="round" />
      <path d="M18 132 L42 236 H318 L342 132" fill="none" stroke={ART.ink} strokeWidth="1.5" strokeLinejoin="round" />
      <g stroke={ART.brass} strokeWidth="3">
        <line x1="26" y1="168" x2="334" y2="168" />
        <line x1="34" y1="202" x2="326" y2="202" />
        {[90, 140, 180, 220, 270].map(x => (
          <line key={x} x1={x} y1="132" x2={x + (x - 180) * 0.05} y2="236" />
        ))}
      </g>
      <ellipse cx="54" cy="240" rx="10" ry="4" fill={ART.ink} />
      <ellipse cx="306" cy="240" rx="10" ry="4" fill={ART.ink} />
    </svg>
  );
}
