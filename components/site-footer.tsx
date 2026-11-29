import { mailLink } from '../lib/mail-link';
import { openingHours, practiceName, publicEmail, publicPhone } from '../content/business';
import { SiteLink } from './site-link';
import { practiceAddress, practiceHours } from './practice-details';
import { OpenBadge } from './open-badge';
import { BankersLamp } from './art/bankers-lamp';
import { Wordmark } from './art/wordmark';

const folios = [
  { href: '/', label: 'Home' },
  { href: '/services/', label: 'Services' },
  { href: '/fees/', label: 'Fixed fees' },
  { href: '/tax-dates/', label: 'Tax dates' },
  { href: '/contact/', label: 'Contact' },
];

/** The ledger's inside cover: navy cloth with gilt tooling. */
export function SiteFooter() {
  return (
    <footer className="cloth relative overflow-hidden pt-4">
      <div className="gilt-fillet" aria-hidden="true" />
      <div className="lamp-pool absolute -bottom-48 -right-24 size-[36rem] opacity-50" aria-hidden="true" />
      <div className="wrap relative pt-16 pb-10">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,2fr)] lg:gap-20">
          <div>
            <SiteLink href="/" className="inline-block text-ink no-underline">
              <Wordmark size="lg" />
            </SiteLink>
            <p className="mt-5 max-w-sm text-lg leading-relaxed text-muted">
              Fixed-fee accountants and tax advisers on High Petergate, York, since 2009.
            </p>
            <SiteLink href="/contact/" className="button mt-8">
              Ask for a fixed-fee quote
            </SiteLink>
          </div>

          <div className="grid gap-10 sm:grid-cols-3">
            {practiceAddress && (
              <div>
                <h2 className="eyebrow mb-4 text-gilt">Office</h2>
                {practiceAddress}
              </div>
            )}
            {practiceHours && (
              <div>
                <h2 className="eyebrow mb-4 text-gilt">Hours</h2>
                {practiceHours}
                <OpenBadge hours={openingHours} className="mt-3" />
              </div>
            )}
            <div>
              <h2 className="eyebrow text-gilt">Direct</h2>
              <p className="mt-4">
                <a href={mailLink(publicEmail)} className="text-link break-all text-[0.9375rem]">
                  {publicEmail}
                </a>
              </p>
              {publicPhone && (
                <p className="mt-2">
                  <a href={`tel:${publicPhone.replace(/[^+0-9]/g, '')}`} className="text-link tabular">{publicPhone}</a>
                </p>
              )}
              <nav aria-label="Footer" className="mt-6">
                <ul className="flex flex-wrap gap-x-5 gap-y-1.5 text-[0.9375rem]">
                  {folios.map(f => (
                    <li key={f.href}>
                      <SiteLink href={f.href} className="text-muted no-underline hover:text-ink hover:underline">
                        {f.label}
                      </SiteLink>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-6 border-t border-gilt/40 pt-6 text-sm text-muted sm:flex-row sm:items-end sm:justify-between">
          <p>{practiceName}</p>
          <div className="flex items-end gap-4">
            <p>
              Built with{' '}
              <a href="https://jamstacks.net" className="text-link">
                jamstacks.net
              </a>
            </p>
            <BankersLamp size={56} showGlow={false} />
          </div>
        </div>
      </div>
    </footer>
  );
}
