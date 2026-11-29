"use client";

import { useState } from 'react';
import { DarkModeToggle } from 'jamstacks';
import { Wordmark } from './art/wordmark';
import { IconMenu, IconClose } from './art/icons';
import { SiteLink } from './site-link';
import { practiceName } from '../content/business';

const links = [
  { href: '/services/', label: 'Services' },
  { href: '/fees/', label: 'Fixed fees' },
  { href: '/tax-dates/', label: 'Tax dates' },
  { href: '/contact/', label: 'Contact' },
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-surface">
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[5px] border-y border-margin" aria-hidden="true" />
      <div className="wrap flex min-h-[4.75rem] items-center justify-between gap-4">
        <SiteLink href="/" className="text-ink no-underline" aria-label={`${practiceName}, home`}>
          <Wordmark />
        </SiteLink>

        <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
          {links.map(l => (
            <SiteLink key={l.href} href={l.href} markCurrent="page" className="nav-link">
              {l.label}
            </SiteLink>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <SiteLink href="/contact/" className="button button-small hidden sm:inline-flex">
            Get a quote
          </SiteLink>
          <DarkModeToggle />
          <button
            type="button"
            className="grid size-11 place-items-center rounded-[2px] border border-line text-ink hover:bg-bg md:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <IconClose size={20} /> : <IconMenu size={20} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div id="mobile-nav" className="ruled border-t border-rule bg-surface md:hidden">
          <nav aria-label="Mobile" className="wrap flex flex-col py-3">
            {links.map((l, i) => (
              <SiteLink
                key={l.href}
                href={l.href}
                markCurrent="page"
                onClick={() => setMenuOpen(false)}
                className="flex items-baseline gap-4 border-b border-rule py-3.5 font-serif text-2xl text-ink no-underline last:border-0 aria-[current=page]:text-primary-ink"
              >
                <span className="tabular text-xs text-margin">{String(i + 2).padStart(2, '0')}</span>
                {l.label}
              </SiteLink>
            ))}
            <SiteLink href="/contact/" onClick={() => setMenuOpen(false)} className="button mt-4">
              Get a quote
            </SiteLink>
          </nav>
        </div>
      )}
    </header>
  );
}
