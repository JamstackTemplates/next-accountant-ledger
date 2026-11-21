import { ART, LampFigure } from './bankers-lamp';

/*
  Hero still life, 720 × 800: the partners' desk at 21 High Petergate late on a January afternoon.
  An open ledger under the banker's lamp, bound year books, the calendar torn to 31 JAN, a mug of
  tea, a fountain pen, and the west front of York Minster in the window. Room colours come from
  --scene-* tokens, so light mode reads as dusk and dark mode as after hours.
*/

const T = 604; // ledger top edge
const B = 880; // ledger bottom edge (below the frame)
const L = (t: number) => 118 - 118 * t;
const S = (t: number) => 398 - 10 * t;
const R = (t: number) => 702 + 110 * t;
const Y = (t: number) => T + (B - T) * t;
const at = (a: number, b: number, f: number) => a + (b - a) * f;

/** Rows get further apart towards the viewer. */
const rows = Array.from({ length: 13 }, (_, i) => Math.pow((i + 1) / 14, 0.88) * 0.92);

function scribble(x: number, y: number, width: number, amp = 2.2) {
  const step = 7;
  const count = Math.max(2, Math.floor(width / step));
  let d = `M${x.toFixed(1)} ${y.toFixed(1)} q${step / 2} ${-amp} ${step} 0`;
  for (let i = 1; i < count; i++) d += ` t${step} 0`;
  return d;
}

const books = [
  { x: 26, w: 36, h: 232, fill: '#22325a', label: '2021/22' },
  { x: 64, w: 42, h: 252, fill: '#1f4a3b', label: '2022/23' },
  { x: 108, w: 32, h: 218, fill: '#6b2622', label: '2023/24' },
  { x: 142, w: 40, h: 244, fill: '#22325a', label: '2024/25' },
];

export function LampDeskScene({ className = '' }: { className?: string }) {
  const leftEntries = rows.slice(0, 9);
  const rightEntries = rows.slice(0, 7);
  const totalRow = rows[8];
  const ink = '#2a3762';

  return (
    <svg
      viewBox="0 0 720 800"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label="Illustration: an open ledger under a green banker's lamp on a walnut desk, with bound year books, a desk calendar showing 31 January, a mug of tea, and York Minster's west front in the window."
      className={`lamp-art lamp-hover ${className}`}
    >
      <defs>
        <pattern id="scene-wallpaper" width="22" height="22" patternUnits="userSpaceOnUse">
          <rect width="22" height="22" fill="var(--scene-wall)" />
          <line x1="11" y1="0" x2="11" y2="22" stroke="#ffffff" strokeOpacity="0.035" strokeWidth="6" />
        </pattern>
        <radialGradient id="scene-pool" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="var(--glow)" stopOpacity="0.95" />
          <stop offset="45%" stopColor="var(--glow)" stopOpacity="0.4" />
          <stop offset="100%" stopColor="var(--glow)" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="scene-cone" cx="50%" cy="0%" r="100%">
          <stop offset="0%" stopColor="var(--glow)" stopOpacity="0.75" />
          <stop offset="70%" stopColor="var(--glow)" stopOpacity="0.12" />
          <stop offset="100%" stopColor="var(--glow)" stopOpacity="0" />
        </radialGradient>
        <clipPath id="scene-window">
          <path d="M478 430 V150 A106 106 0 0 1 690 150 V430 Z" />
        </clipPath>
      </defs>

      {/* Wall */}
      <rect width="720" height="800" fill="url(#scene-wallpaper)" />

      {/* Window onto Petergate and the Minster's west front */}
      <g clipPath="url(#scene-window)">
        <rect x="470" y="40" width="230" height="400" fill="var(--scene-sky)" />
        <rect x="470" y="330" width="230" height="110" fill="var(--scene-sky-low)" />
        <circle cx="652" cy="122" r="15" fill="var(--glow)" opacity="0.95" />
        {/* West front: two towers with pinnacles and the great west window */}
        <g fill="var(--scene-minster)">
          <path d="M520 430 V214 h8 v-16 h4 v16 h12 v-16 h4 v16 h8 v-16 h4 v16 h8 v-16 h4 v16 h0 V430 Z" />
          <path d="M600 430 V214 h8 v-16 h4 v16 h12 v-16 h4 v16 h8 v-16 h4 v16 h8 v-16 h4 v16 h0 V430 Z" />
          <path d="M572 430 V282 L586 252 L600 282 V430 Z" />
          <path d="M470 430 V376 L492 360 L512 376 V430 Z M640 430 V368 h20 v-14 h8 v14 h32 V430 Z" />
        </g>
        <path d="M578 340 V300 A8 8 0 0 1 594 300 V340 Z" fill="var(--glow)" opacity="0.55" />
        <g fill="var(--glow)" opacity="0.45">
          <rect x="532" y="250" width="6" height="16" rx="3" />
          <rect x="546" y="250" width="6" height="16" rx="3" />
          <rect x="612" y="250" width="6" height="16" rx="3" />
          <rect x="626" y="250" width="6" height="16" rx="3" />
        </g>
      </g>
      {/* Window frame, glazing bars and sill */}
      <path d="M478 430 V150 A106 106 0 0 1 690 150 V430 Z" fill="none" stroke="#4a2f1c" strokeWidth="12" />
      <path d="M584 44 V430 M478 300 H690" stroke="#4a2f1c" strokeWidth="5" />
      <rect x="460" y="428" width="248" height="16" rx="2" fill="#5a3a22" stroke={ART.ink} strokeWidth="1.5" />

      {/* Desk */}
      <rect x="0" y="540" width="720" height="260" fill="var(--scene-desk)" />
      <rect x="0" y="536" width="720" height="8" fill="#5a3a22" />
      <g stroke="#ffffff" strokeOpacity="0.05" strokeWidth="2" fill="none">
        <path d="M0 570 C180 562 360 580 720 566" />
        <path d="M0 610 C200 600 420 622 720 604" />
        <path d="M0 700 C240 690 460 712 720 694" />
      </g>

      {/* Bound year ledgers */}
      {books.map(b => (
        <g key={b.label}>
          <rect x={b.x + 3} y={540 - b.h + 3} width={b.w} height={b.h} fill="#000000" opacity="0.25" />
          <rect x={b.x} y={540 - b.h} width={b.w} height={b.h} fill={b.fill} stroke={ART.ink} strokeWidth="1.5" />
          <line x1={b.x + 4} y1={540 - b.h + 16} x2={b.x + b.w - 4} y2={540 - b.h + 16} stroke={ART.brass} strokeWidth="2" />
          <line x1={b.x + 4} y1={540 - b.h + 21} x2={b.x + b.w - 4} y2={540 - b.h + 21} stroke={ART.brass} strokeWidth="1" />
          <line x1={b.x + 4} y1={520} x2={b.x + b.w - 4} y2={520} stroke={ART.brass} strokeWidth="2" />
          <rect x={b.x + 6} y={540 - b.h + 40} width={b.w - 12} height="74" fill="#000000" opacity="0.22" />
          <text
            transform={`translate(${b.x + b.w / 2 + 4} ${540 - b.h + 77}) rotate(-90)`}
            textAnchor="middle"
            fontFamily="'IBM Plex Mono', monospace"
            fontSize="11"
            letterSpacing="1"
            fill={ART.brassLight}
          >
            {b.label}
          </text>
        </g>
      ))}
      {/* The leaning current year */}
      <g transform="rotate(9 214 540)">
        <rect x="186" y="300" width="40" height="240" fill="#1f4a3b" stroke={ART.ink} strokeWidth="1.5" />
        <line x1="190" y1="318" x2="222" y2="318" stroke={ART.brass} strokeWidth="2" />
        <line x1="190" y1="522" x2="222" y2="522" stroke={ART.brass} strokeWidth="2" />
        <text transform="translate(210 380) rotate(-90)" textAnchor="middle" fontFamily="'IBM Plex Mono', monospace" fontSize="11" letterSpacing="1" fill={ART.brassLight}>
          2025/26
        </text>
      </g>

      {/* Desk calendar torn to 31 January */}
      <g>
        <path d="M494 586 L506 494 H570 L582 586 Z" fill="#3a2616" stroke={ART.ink} strokeWidth="1.5" />
        <rect x="502" y="478" width="72" height="88" rx="2" fill={ART.paper} stroke={ART.ink} strokeWidth="1.5" />
        <rect x="502" y="478" width="72" height="22" rx="2" fill={ART.red} stroke={ART.ink} strokeWidth="1.5" />
        <text x="538" y="494" textAnchor="middle" fontFamily="'IBM Plex Mono', monospace" fontSize="12" fontWeight="500" letterSpacing="2" fill="#fbf6e7">JAN</text>
        <text x="538" y="546" textAnchor="middle" fontFamily="'Young Serif', Georgia, serif" fontSize="38" fill={ART.ink}>31</text>
        <circle cx="516" cy="474" r="3" fill={ART.brass} stroke={ART.ink} />
        <circle cx="560" cy="474" r="3" fill={ART.brass} stroke={ART.ink} />
      </g>

      {/* Mug of tea */}
      <g>
        <path d="M640 512 c-10 -14 10 -20 0 -34" stroke="#ffffff" strokeOpacity="0.35" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <path d="M624 516 c-10 -14 10 -20 0 -34" stroke="#ffffff" strokeOpacity="0.25" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <path d="M664 538 c22 0 22 30 0 30" stroke={ART.paperShade} strokeWidth="7" fill="none" />
        <path d="M664 538 c22 0 22 30 0 30" stroke={ART.ink} strokeWidth="1.5" fill="none" />
        <path d="M604 524 h62 v58 c0 8 -6 12 -14 12 h-34 c-8 0 -14 -4 -14 -12 Z" fill={ART.paper} stroke={ART.ink} strokeWidth="1.5" />
        <rect x="604" y="542" width="62" height="12" fill={ART.green} />
        <ellipse cx="635" cy="524" rx="31" ry="6" fill="#7a4a22" stroke={ART.ink} strokeWidth="1.5" />
      </g>

      {/* Light from the lamp */}
      <path d="M214 362 L530 362 L760 800 L-30 800 Z" fill="url(#scene-cone)" style={{ opacity: 'var(--glow-opacity)', mixBlendMode: 'screen' }} />
      <ellipse cx="370" cy="660" rx="380" ry="230" fill="url(#scene-pool)" style={{ opacity: 'var(--glow-opacity)', mixBlendMode: 'screen' }} />

      {/* Lamp */}
      <g transform="translate(200 262)">
        <LampFigure />
      </g>

      {/* Open ledger lying on the desk */}
      <path d={`M${L(0) - 14} ${T - 10} L${R(0) + 14} ${T - 10} L${R(1) + 20} ${B} L${L(1) - 20} ${B} Z`} fill="#163d2f" stroke={ART.ink} strokeWidth="2" />
      <path d={`M${L(0) - 4} ${T - 4} L${R(0) + 4} ${T - 4} L${R(1) + 6} ${B} L${L(1) - 6} ${B} Z`} fill={ART.paperShade} />
      <path d={`M${L(0)} ${T} L${S(0)} ${T - 2} L${S(1)} ${B} L${L(1)} ${B} Z`} fill={ART.paper} stroke={ART.ink} strokeWidth="1.5" />
      <path d={`M${S(0)} ${T - 2} L${R(0)} ${T} L${R(1)} ${B} L${S(1)} ${B} Z`} fill={ART.paper} stroke={ART.ink} strokeWidth="1.5" />
      {/* Gutter shadow */}
      <path d={`M${S(0) - 10} ${T} L${S(0) + 10} ${T} L${S(1) + 14} ${B} L${S(1) - 14} ${B} Z`} fill={ART.paperShade} opacity="0.9" />
      <line x1={S(0)} y1={T - 2} x2={S(1)} y2={B} stroke={ART.ink} strokeWidth="1.5" />

      {/* Ruling */}
      <g stroke={ART.rule} strokeWidth="1">
        {rows.map(t => (
          <g key={t}>
            <line x1={L(t) + 4} y1={Y(t)} x2={S(t) - 12} y2={Y(t)} />
            <line x1={S(t) + 12} y1={Y(t)} x2={R(t) - 4} y2={Y(t)} />
          </g>
        ))}
      </g>
      {/* Red margin rules and money columns */}
      <g strokeWidth="1">
        {[0.16, 0.172].map(f => (
          <line key={f} x1={at(L(0), S(0), f)} y1={T} x2={at(L(1), S(1), f)} y2={B} stroke={ART.red} />
        ))}
        {[0.6, 0.612].map(f => (
          <line key={f} x1={at(S(0), R(0), f)} y1={T} x2={at(S(1), R(1), f)} y2={B} stroke={ART.red} />
        ))}
        {[0.8, 0.9].map(f => (
          <line key={f} x1={at(S(0), R(0), f)} y1={T} x2={at(S(1), R(1), f)} y2={B} stroke={ART.rule} />
        ))}
      </g>

      {/* Headings */}
      <text x={at(L(0), S(0), 0.2)} y={T + 15} fontFamily="'Young Serif', Georgia, serif" fontSize="13" fill={ART.ink} transform={`translate(0 ${T + 15}) scale(1 0.8) translate(0 ${-(T + 15)})`}>
        Brought forward
      </text>
      <text x={at(S(0), R(0), 0.06)} y={T + 15} fontFamily="'Young Serif', Georgia, serif" fontSize="13" fill={ART.ink} transform={`translate(0 ${T + 15}) scale(1 0.8) translate(0 ${-(T + 15)})`}>
        Particulars
      </text>

      {/* Left page: dated entries in the margin and ink in the body */}
      {leftEntries.slice(1).map((t, i) => {
        const y = Y(t) - 5;
        const x0 = at(L(t), S(t), 0.2);
        const widths = [150, 110, 180, 90, 140, 170, 100, 125];
        return (
          <g key={t}>
            <text x={at(L(t), S(t), 0.03)} y={y + 2} fontFamily="'IBM Plex Mono', monospace" fontSize={9 + i * 0.45} fill={ART.red}>
              {['06/4', '19/5', '31/7', '07/8', '05/10', '31/10', '07/11', '22/12'][i]}
            </text>
            <path d={scribble(x0, y, widths[i] * (1 + t * 0.4))} stroke={ink} strokeWidth={1.2 + t} fill="none" strokeLinecap="round" />
          </g>
        );
      })}

      {/* Right page: fees and figures in the money columns */}
      {rightEntries.slice(1).map((t, i) => {
        const y = Y(t) - 5;
        const pounds = ['165', '55', '40', '165', '295', '165'][i];
        const size = 11 + t * 9;
        return (
          <g key={t}>
            <path d={scribble(at(S(t), R(t), 0.06), y, [140, 96, 120, 80, 150, 104][i] * (1 + t * 0.5))} stroke={ink} strokeWidth={1.2 + t} fill="none" strokeLinecap="round" />
            <text x={at(S(t), R(t), 0.785)} y={y + 3} textAnchor="end" fontFamily="'IBM Plex Mono', monospace" fontSize={size} fill={ink}>
              {pounds}
            </text>
            <text x={at(S(t), R(t), 0.82)} y={y + 3} fontFamily="'IBM Plex Mono', monospace" fontSize={size} fill={ink}>
              00
            </text>
          </g>
        );
      })}
      {/* Totalled with the single-over, double-under rule */}
      <g stroke={ART.red} strokeWidth="1.6">
        <line x1={at(S(totalRule0()), R(totalRule0()), 0.62)} y1={Y(totalRule0()) + 2} x2={at(S(totalRule0()), R(totalRule0()), 0.98)} y2={Y(totalRule0()) + 2} />
        <line x1={at(S(totalRow), R(totalRow), 0.62)} y1={Y(totalRow) + 4} x2={at(S(totalRow), R(totalRow), 0.98)} y2={Y(totalRow) + 4} />
        <line x1={at(S(totalRow), R(totalRow), 0.62)} y1={Y(totalRow) + 8} x2={at(S(totalRow), R(totalRow), 0.98)} y2={Y(totalRow) + 8} />
      </g>
      <text x={at(S(totalRow), R(totalRow), 0.06)} y={Y(totalRow) - 6} fontFamily="'Young Serif', Georgia, serif" fontSize="20" fill={ART.ink}>
        Filed on time
      </text>
      <text x={at(S(totalRow), R(totalRow), 0.785)} y={Y(totalRow) - 6} textAnchor="end" fontFamily="'IBM Plex Mono', monospace" fontSize="20" fontWeight="500" fill={ART.ink}>
        885
      </text>
      <text x={at(S(totalRow), R(totalRow), 0.82)} y={Y(totalRow) - 6} fontFamily="'IBM Plex Mono', monospace" fontSize="20" fontWeight="500" fill={ART.ink}>
        00
      </text>
      {/* Green ledger tick beside the total */}
      <path d={`M${at(S(totalRow), R(totalRow), 0.5)} ${Y(totalRow) - 14} l8 9 l16 -22`} stroke={ART.green} strokeWidth="3.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />

      {/* Fountain pen resting across the left page */}
      <g transform="translate(70 770) rotate(-16)">
        <rect x="4" y="4" width="196" height="16" rx="8" fill="#000000" opacity="0.2" />
        <path d="M0 8 h150 v16 h-150 a8 8 0 0 1 0 -16 Z" fill="#1b2a4a" stroke={ART.ink} strokeWidth="1.5" transform="translate(0 -8)" />
        <rect x="118" y="0" width="8" height="16" fill={ART.brass} stroke={ART.ink} strokeWidth="1" />
        <path d="M150 0 L172 4 L172 12 L150 16 Z" fill="#22325a" stroke={ART.ink} strokeWidth="1.5" />
        <path d="M172 4 L196 8 L172 12 Z" fill={ART.brass} stroke={ART.ink} strokeWidth="1.2" />
        <line x1="20" y1="3" x2="96" y2="3" stroke={ART.brass} strokeWidth="2" />
        <line x1="14" y1="5" x2="110" y2="5" stroke="#ffffff" strokeOpacity="0.25" strokeWidth="2" />
      </g>
    </svg>
  );
}

/** The ruled line above the total sits one row above it. */
function totalRule0() {
  return rows[7];
}
