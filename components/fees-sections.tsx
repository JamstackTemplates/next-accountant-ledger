import type { ReactNode } from 'react';
import { FeeNote } from './fee-note';
import { ReceiptSpike } from './art/receipt-spike';
import { IconTick } from './art/icons';
import { packages, oneOffFees, formatPounds } from '../content/packages';
import { services } from '../content/services';

/* Packages: four detailed fee notes on the blotter */
export function PackageNotes({ children }: { children: ReactNode }) {
  return (
    <section aria-label="Monthly packages" className="blotter py-20 sm:py-28">
      <div className="wrap">
        {children}
        <div className="mt-20 grid items-start gap-x-6 gap-y-16 md:grid-cols-2 xl:grid-cols-4">
          {packages.map((pkg, i) => (
            <FeeNote key={pkg.id} pkg={pkg} detailed className={pkg.featured ? 'xl:-translate-y-4' : i % 2 ? 'xl:rotate-1' : 'xl:-rotate-1'} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* What's included: services as rows, packages as columns, ticked like a ledger */
export function InclusionLedger({ children }: { children: ReactNode }) {
  return (
    <section aria-label="What's included" className="ruled bg-bg py-20 [--ruling:2.5rem] sm:py-28">
      <div className="wrap">
        {children}
        <div
          tabIndex={0}
          role="region"
          aria-labelledby="inclusion-caption"
          className="sheet mt-12 overflow-x-auto shadow-[0_30px_50px_-30px_rgb(var(--shadow)/0.55)]"
        >
          <table className="w-full min-w-[40rem] border-collapse text-left">
            <caption id="inclusion-caption" className="sr-only">
              Services included in each monthly package
            </caption>
            <thead>
              <tr className="border-b-[4px] border-double border-margin">
                <th scope="col" className="sticky left-0 z-10 bg-paper px-4 py-5 sm:px-5 align-bottom font-mono text-xs font-normal uppercase tracking-[0.14em] text-muted sm:px-8">
                  Service
                </th>
                {packages.map(pkg => (
                  <th key={pkg.id} scope="col" className={`px-4 py-5 text-center align-bottom ${pkg.featured ? 'bg-[#f6e7b9]/60' : ''}`}>
                    <span className="block font-serif text-lg leading-tight font-normal">{pkg.name}</span>
                    <span className="tabular mt-1 block text-xs font-normal text-muted">{formatPounds(pkg.pricePence)} +VAT/mo</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {services.map(s => (
                <tr key={s.id} className="border-b border-rule transition-colors hover:bg-[#f6e7b9]/35">
                  <th scope="row" className="sticky left-0 z-10 w-[9.5rem] bg-paper px-4 py-3.5 font-normal shadow-[1px_0_0_var(--rule)] sm:w-auto sm:px-8 sm:shadow-none">
                    <span className="block font-semibold leading-snug">{s.name}</span>
                    <span className="hidden max-w-sm text-sm text-muted sm:block">{s.description}</span>
                  </th>
                  {packages.map(pkg => (
                    <td key={pkg.id} className={`px-4 py-3.5 text-center ${pkg.featured ? 'bg-[#f6e7b9]/60' : ''}`}>
                      {pkg.includes.includes(s.id) ? (
                        <>
                          <IconTick size={22} className="mx-auto" />
                          <span className="sr-only">Included</span>
                        </>
                      ) : (
                        <>
                          <span className="text-line" aria-hidden="true">—</span>
                          <span className="sr-only">Not included</span>
                        </>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

/* One-off fees: a till receipt beside the receipt spike */
export function OneOffReceipt({ children, footnote }: { children: ReactNode; footnote: ReactNode }) {
  return (
    <section aria-label="One-off fees" className="grain bg-surface py-20 sm:py-28">
      <div className="wrap grid items-center gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-20">
        <div>
          {children}
          <ReceiptSpike size={200} className="mt-10 hidden lg:block" />
        </div>
        <div className="receipt sheet mx-auto w-full max-w-md px-7 pb-10 pt-8 font-mono text-[0.9375rem] lg:rotate-[1.2deg]">
          <p className="text-center text-xs uppercase tracking-[0.2em] text-muted">Ledger &amp; Lamp · York</p>
          <p className="mt-1 text-center text-xs uppercase tracking-[0.2em] text-muted">One-off fees · excl. VAT at 20%</p>
          <ul className="mt-6 border-y border-dashed border-ink/40 py-2">
            {oneOffFees.map(item => (
              <li key={item.id} className="flex items-baseline gap-2 py-2.5">
                <span className="font-sans text-base leading-snug">{item.name}</span>
                <span className="mb-1 min-w-4 flex-1 border-b-2 border-dotted border-ink/30" aria-hidden="true" />
                <span className="tabular whitespace-nowrap text-right font-medium">
                  {item.from ? <span className="text-xs font-normal text-muted">from </span> : null}
                  {formatPounds(item.pricePence)}
                  <span className="text-xs font-normal text-muted"> +VAT</span>
                  {item.unit ? <span className="block text-xs font-normal text-muted">{item.unit}</span> : null}
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-5 font-sans text-sm text-muted">{footnote}</p>
        </div>
      </div>
    </section>
  );
}

/* How our fees work: margin-noted paragraphs */
export function FeeRules({ children }: { children: ReactNode }) {
  return (
    <section aria-label="How our fees work" className="cloth py-20 sm:py-28">
      <div className="wrap">{children}</div>
    </section>
  );
}

function FeeRule({ note, title, children }: { note: ReactNode; title: ReactNode; children: ReactNode }) {
  return (
    <div className="grid gap-2 border-t border-gilt/40 py-8 lg:grid-cols-[11rem_minmax(0,1fr)] lg:gap-10">
      <p className="eyebrow pt-2 text-gilt">{note}</p>
      <div className="max-w-2xl">
        <h3 className="font-serif text-2xl">{title}</h3>
        <p className="mt-2 text-lg text-muted">{children}</p>
      </div>
    </div>
  );
}

export const FeeRulesList = Object.assign(FeeRules, { Rule: FeeRule });
