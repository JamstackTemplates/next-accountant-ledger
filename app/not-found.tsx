import { SiteLink } from '../components/site-link';
import { UnreconciledLedger } from '../components/art/unreconciled-ledger';
import { Arrow } from '../components/ledger';

export default function NotFound() {
  const entries = [
    { href: '/', label: 'Back to the home page', folio: '01' },
    { href: '/tax-dates/', label: 'Check the key tax dates', folio: '04' },
    { href: '/contact/', label: 'Write to Ruth and Owen', folio: '05' },
  ];
  return (
    <section className="ruled bg-bg py-20 [--ruling:2.5rem] sm:py-28">
      <div className="wrap grid items-center gap-16 lg:grid-cols-2 lg:gap-20">
        <div>
          <p className="eyebrow">Error 404 · Unreconciled</p>
          <h1 className="display mt-5 text-[clamp(2.6rem,5vw,4.5rem)]">This page doesn't balance.</h1>
          <p className="lede mt-6 max-w-lg">
            We can't find that page in our records. It may have moved, or the address may have been mistyped.
          </p>
          <ul className="mt-10 max-w-lg border-t-2 border-ink">
            {entries.map(e => (
              <li key={e.href}>
                <SiteLink href={e.href} className="group flex items-baseline gap-4 border-b border-rule py-4 text-lg text-ink no-underline hover:text-primary-ink">
                  <span className="tabular text-xs text-margin">{e.folio}</span>
                  <span className="flex-1 font-serif">{e.label}</span>
                  <span className="entry-link border-0 p-0">
                    <Arrow />
                  </span>
                </SiteLink>
              </li>
            ))}
          </ul>
        </div>
        <UnreconciledLedger className="mx-auto mt-16 w-full max-w-md lg:mt-0" />
      </div>
    </section>
  );
}
