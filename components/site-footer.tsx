import { business } from '../content/business';
import { SiteLink } from './site-link';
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
              Fixed-fee accountants and tax advisers on High Petergate, York, since {business.founded}.
            </p>
            <SiteLink href="/contact/" className="button mt-8">
              Ask for a fixed-fee quote
            </SiteLink>
          </div>

          <div className="grid gap-10 sm:grid-cols-3">
            <div>
              <h2 className="eyebrow text-gilt">Office</h2>
              <address className="mt-4 not-italic leading-relaxed">
                {business.address.streetAddress}
                <br />
                {business.address.addressLocality} <span className="tabular">{business.address.postalCode}</span>
              </address>
              <p className="mt-3 text-sm text-muted">{business.address.landmark}</p>
            </div>

            <div>
              <h2 className="eyebrow text-gilt">Hours</h2>
              <dl className="tabular mt-4 space-y-1 text-sm">
                <div className="flex justify-between gap-4"><dt>Mon–Thu</dt><dd>08:30–17:30</dd></div>
                <div className="flex justify-between gap-4"><dt>Fri</dt><dd>08:30–16:00</dd></div>
                <div className="flex justify-between gap-4 text-muted"><dt>Sat–Sun</dt><dd>Closed</dd></div>
              </dl>
              <OpenBadge hours={business.hours} className="mt-4" />
            </div>

            <div>
              <h2 className="eyebrow text-gilt">Direct</h2>
              <p className="mt-4">
                <a href={`mailto:${business.email}`} className="text-link break-all text-[0.9375rem]">
                  {business.email}
                </a>
              </p>
              <p className="mt-2">
                <a href={`tel:${business.phone.replace(/\s/g, '')}`} className="text-link tabular">
                  {business.phoneDisplay}
                </a>
              </p>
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
          <p className="max-w-xl">
            Fictitious sample for the Jamstacks gallery. The business, people and contact details are invented,
            and no membership of any professional body, regulator or award is claimed.
          </p>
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
