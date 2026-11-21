import type { SVGProps } from 'react';

/* Shared colours for physical objects. They stay the same in both modes; only rooms change. */
export const ART = {
  ink: '#121a2e',
  green: '#1d6b4e',
  greenDeep: '#11452f',
  greenLight: '#8fdcb5',
  brass: '#c79c3e',
  brassDeep: '#8a6a22',
  brassLight: '#ecd08a',
  paper: '#fbf6e7',
  paperShade: '#eadfc4',
  rule: '#a9bfd4',
  red: '#b23a32',
} as const;

/**
 * The green-glass banker's lamp in side view, drawn in a 340 × 300 box. Flat fills sit 2px off
 * their outlines like old two-colour print. Place it with a transform inside a larger scene.
 */
export function LampFigure({ chain = true }: { chain?: boolean }) {
  const o = { stroke: ART.ink, strokeWidth: 2, strokeLinejoin: 'round' as const };
  return (
    <g fill="none">
      {/* Base */}
      <path d="M86 300 C86 284 110 276 170 276 C230 276 254 284 254 300 Z" fill={ART.brassDeep} transform="translate(2 1)" />
      <path d="M86 300 C86 284 110 276 170 276 C230 276 254 284 254 300 Z" fill={ART.brass} />
      <path d="M86 300 C86 284 110 276 170 276 C230 276 254 284 254 300 Z" fill="none" {...o} />
      <path d="M112 290 C140 284 200 284 228 290" stroke={ART.brassLight} strokeWidth="2.5" strokeLinecap="round" />
      <path d="M140 276 C140 266 152 262 170 262 C188 262 200 266 200 276" fill={ART.brass} {...o} />
      {/* Stem with turned knops */}
      <rect x="163" y="96" width="14" height="168" fill={ART.brass} />
      <rect x="163" y="96" width="14" height="168" fill="none" {...o} />
      <line x1="167" y1="104" x2="167" y2="256" stroke={ART.brassLight} strokeWidth="2" />
      <ellipse cx="170" cy="150" rx="13" ry="7" fill={ART.brass} {...o} />
      <ellipse cx="170" cy="222" rx="15" ry="8" fill={ART.brass} {...o} />
      {/* Bracket under the shade */}
      <path d="M140 98 L200 98 L190 112 L150 112 Z" fill={ART.brassDeep} {...o} />

      {/* Shade: green cased glass */}
      <path d="M14 88 C14 36 62 16 170 16 C278 16 326 36 326 88 Z" fill={ART.greenDeep} transform="translate(3 3)" />
      <path d="M14 88 C14 36 62 16 170 16 C278 16 326 36 326 88 Z" fill={ART.green} />
      <path d="M14 88 C14 36 62 16 170 16 C278 16 326 36 326 88 Z" fill="none" {...o} />
      <path d="M44 56 C70 34 116 27 168 27" stroke={ART.greenLight} strokeWidth="5" strokeLinecap="round" opacity="0.9" />
      <path d="M262 34 C284 42 300 52 308 64" stroke={ART.greenDeep} strokeWidth="3" strokeLinecap="round" />
      {/* Brass rim and the lit underside */}
      <rect x="6" y="86" width="328" height="10" rx="5" fill={ART.brass} {...o} />
      <path d="M22 96 C80 104 260 104 318 96" stroke="var(--glow)" strokeWidth="5" strokeLinecap="round" />
      {/* Finial */}
      <circle cx="170" cy="11" r="6" fill={ART.brass} {...o} />

      {chain && (
        <g className="pull-chain-swing">
          <line x1="262" y1="96" x2="262" y2="178" stroke={ART.brassDeep} strokeWidth="2.5" strokeDasharray="1 4" strokeLinecap="round" />
          <path d="M256 178 h12 l-2 14 h-8 z" fill={ART.brass} {...o} strokeWidth={1.5} />
        </g>
      )}
    </g>
  );
}

type BankersLampProps = SVGProps<SVGSVGElement> & {
  /** Rendered width in pixels; height follows the drawing. */
  size?: number;
  /** Draw the warm cone of light falling below the shade. */
  showGlow?: boolean;
};

/** The lamp on its own, optionally with its cone of light. Decorative. */
export function BankersLamp({ size = 160, showGlow = true, className = '', ...props }: BankersLampProps) {
  const height = showGlow ? 420 : 304;
  return (
    <svg
      width={size}
      height={Math.round((size * height) / 344)}
      viewBox={`-2 -2 344 ${height}`}
      fill="none"
      aria-hidden="true"
      className={`lamp-art lamp-hover overflow-visible ${className}`}
      {...props}
    >
      {showGlow && (
        <>
          <defs>
            <radialGradient id="lamp-cone-glow" cx="50%" cy="0%" r="100%">
              <stop offset="0%" stopColor="var(--glow)" stopOpacity="0.85" />
              <stop offset="55%" stopColor="var(--glow)" stopOpacity="0.25" />
              <stop offset="100%" stopColor="var(--glow)" stopOpacity="0" />
            </radialGradient>
          </defs>
          <path d="M20 98 L320 98 L420 418 L-80 418 Z" fill="url(#lamp-cone-glow)" style={{ opacity: 'var(--glow-opacity)' }} />
        </>
      )}
      <LampFigure />
    </svg>
  );
}
