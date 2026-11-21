import { ART } from './bankers-lamp';

/** "Ledger & Lamp" in Young Serif with the lamp shade as the badge. */
export function Wordmark({ className = '', size = 'md' }: { className?: string; size?: 'md' | 'lg' }) {
  const big = size === 'lg';
  return (
    <span className={`flex items-center gap-2.5 select-none ${className}`}>
      <svg width={big ? 52 : 34} height={big ? 40 : 26} viewBox="0 0 34 26" fill="none" aria-hidden="true" className="shrink-0">
        <path d="M2 15 C2 6 8 3 17 3 C26 3 32 6 32 15 Z" fill={ART.greenDeep} transform="translate(1 1)" />
        <path d="M2 15 C2 6 8 3 17 3 C26 3 32 6 32 15 Z" fill={ART.green} stroke="currentColor" strokeWidth="1.2" />
        <path d="M6 10 C9 6 13 5 17 5" stroke={ART.greenLight} strokeWidth="1.5" strokeLinecap="round" />
        <rect x="1" y="14.5" width="32" height="2.5" rx="1.25" fill={ART.brass} stroke="currentColor" strokeWidth="0.8" />
        <path d="M5 18 C12 19.5 22 19.5 29 18" stroke="var(--glow)" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M17 17 v6 M11 24.5 h12" stroke={ART.brass} strokeWidth="2" strokeLinecap="round" />
      </svg>
      <span className={`font-serif tracking-tight whitespace-nowrap ${big ? 'text-4xl sm:text-5xl' : 'text-[1.4rem] sm:text-[1.6rem]'}`}>
        Ledger <span className="text-primary-ink">&amp;</span> Lamp
      </span>
    </span>
  );
}
