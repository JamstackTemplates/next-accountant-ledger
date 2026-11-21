import sharp from 'sharp';
import { mkdirSync } from 'node:fs';

mkdirSync('public', { recursive: true });

const svg = `
<svg width="1200" height="630" viewBox="0 0 1200 630" fill="none" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <radialGradient id="lampGlow" cx="600" cy="315" r="450" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#f3d98b" stop-opacity="0.45"/>
      <stop offset="45%" stop-color="#f3d98b" stop-opacity="0.15"/>
      <stop offset="100%" stop-color="#f3d98b" stop-opacity="0"/>
    </radialGradient>
    <pattern id="clothDots" width="12" height="12" patternUnits="userSpaceOnUse">
      <circle cx="6" cy="6" r="1" fill="#ffffff" fill-opacity="0.04"/>
    </pattern>
  </defs>

  <!-- Navy cloth background -->
  <rect width="1200" height="630" fill="#0f1626"/>
  <rect width="1200" height="630" fill="url(#clothDots)"/>

  <!-- Gilt tooling outer border -->
  <rect x="40" y="40" width="1120" height="550" rx="4" fill="none" stroke="#d9b65c" stroke-width="2.5"/>
  <rect x="52" y="52" width="1096" height="526" rx="2" fill="none" stroke="#d9b65c" stroke-width="1.2" stroke-dasharray="6 4"/>

  <!-- Corner fleurons -->
  <g fill="#d9b65c">
    <circle cx="40" cy="40" r="6"/>
    <circle cx="1160" cy="40" r="6"/>
    <circle cx="40" cy="590" r="6"/>
    <circle cx="1160" cy="590" r="6"/>
  </g>

  <!-- Warm lamp glow cone pooling on center -->
  <ellipse cx="600" cy="330" rx="480" ry="260" fill="url(#lampGlow)"/>

  <!-- Banker's Lamp Top Center -->
  <g transform="translate(520, 80)">
    <!-- Brass base/arm -->
    <path d="M80 140 C80 100, 65 70, 65 30" stroke="#d9b65c" stroke-width="5" stroke-linecap="round"/>
    <ellipse cx="80" cy="142" rx="36" ry="8" fill="#d9b65c" stroke="#16213a" stroke-width="2"/>
    <!-- Swivel bracket -->
    <rect x="62" y="24" width="36" height="8" rx="2" fill="#d9b65c"/>
    <!-- Green shade -->
    <path d="M10 45 C20 18, 140 18, 150 45 L142 62 C130 56, 30 56, 18 62 Z" fill="#1d6b4e" stroke="#16213a" stroke-width="2"/>
    <!-- Shade highlight -->
    <path d="M26 34 C44 26, 116 26, 134 34" stroke="#7fd1a8" stroke-width="3" stroke-linecap="round"/>
    <!-- Bottom white lip / filament -->
    <ellipse cx="80" cy="58" rx="55" ry="8" fill="#f3d98b" opacity="0.95"/>
    <!-- Pull chain -->
    <line x1="110" y1="60" x2="110" y2="105" stroke="#d9b65c" stroke-width="2" stroke-dasharray="2 3"/>
    <circle cx="110" cy="108" r="3.5" fill="#d9b65c"/>
  </g>

  <!-- Wordmark in Young Serif -->
  <text x="600" y="320" font-family="Young Serif, Georgia, serif" font-size="64" font-weight="bold" fill="#fbf8f0" text-anchor="middle" letter-spacing="-1">
    Ledger &amp; Lamp
  </text>
  <text x="600" y="365" font-family="Source Sans 3, sans-serif" font-size="20" font-weight="600" fill="#d9b65c" text-anchor="middle" letter-spacing="4">
    ACCOUNTANTS &amp; TAX ADVISERS · YORK
  </text>

  <!-- Ledger paper strip reading "Fixed fees · Filed on time" -->
  <g transform="translate(300, 410)">
    <rect x="0" y="0" width="600" height="90" rx="6" fill="#fbf8f0" stroke="#d6ccb4" stroke-width="2"/>
    <!-- Blue ruling -->
    <line x1="10" y1="30" x2="590" y2="30" stroke="#b9cbdc" stroke-width="1.2"/>
    <line x1="10" y1="60" x2="590" y2="60" stroke="#b9cbdc" stroke-width="1.2"/>
    <!-- Double red margin rule on left -->
    <line x1="45" y1="0" x2="45" y2="90" stroke="#b23a32" stroke-width="1.2"/>
    <line x1="49" y1="0" x2="49" y2="90" stroke="#b23a32" stroke-width="1.2"/>
    <!-- Content text -->
    <text x="65" y="48" font-family="IBM Plex Mono, monospace" font-size="18" font-weight="bold" fill="#16213a">
      Fixed fees · Filed on time · No surprises
    </text>
    <text x="65" y="76" font-family="Source Sans 3, sans-serif" font-size="14" fill="#4f5a6e">
      Fixed monthly packages for sole traders, landlords and limited companies
    </text>
  </g>
</svg>
`;

await sharp(Buffer.from(svg))
  .jpeg({ quality: 92 })
  .toFile('public/og-image.jpg');

console.log('Generated public/og-image.jpg');
