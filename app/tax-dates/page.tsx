import type { Metadata } from 'next';
import { PageHead } from '../../components/page-head';
import { BankersLamp } from '../../components/art/bankers-lamp';
import { SiteLink } from '../../components/site-link';
import { SectionHead } from '../../components/ledger';
import { TaxDatesInteractiveLedger } from '../../components/tax-dates-filter';
import { YearEndRules } from '../../components/tax-dates-sections';
import { ClosingStrip } from '../../components/services-sections';
import { taxDisclaimer } from '../../content/tax-dates';

export const metadata: Metadata = {
  title: 'UK tax dates 2026/27 – 2027/28',
  description:
    'A plain-English calendar of key UK tax dates and deadlines for sole traders, landlords, limited companies and employers.',
};

export default function TaxDatesPage() {
  return (
    <>
      <PageHead folio="Tax dates" number="04" title="Key UK tax dates, in plain English" motif={<BankersLamp size={230} showGlow />}>
        Filing deadlines and payment dates for the 2026/27 tax year and the start of 2027/28. Choose who you are
        to see only the dates that apply to you.
      </PageHead>

      <section aria-label="Tax date calendar" className="ruled bg-bg py-16 [--ruling:2.5rem] sm:py-24">
        <div className="wrap">
          <TaxDatesInteractiveLedger />
          <p className="mt-6 text-sm text-muted">{taxDisclaimer}</p>
        </div>
      </section>

      <YearEndRules>
        <SectionHead eyebrow={<span className="text-gilt">Rule-based deadlines</span>} title="Dates that depend on your year end">
          Company tax and accounts deadlines depend on when your financial year ends, not on a fixed calendar
          date.
        </SectionHead>
      </YearEndRules>

      <ClosingStrip
        action={
          <SiteLink href="/contact/" className="button">
            Ask us about your dates
          </SiteLink>
        }
      >
        <h2 className="headline text-[clamp(1.75rem,3vw,2.5rem)]">Not sure which dates apply to you? Ask us.</h2>
        <p className="lede mt-3">Tell us how your business is set up and we'll tell you your filing and payment dates.</p>
      </ClosingStrip>
    </>
  );
}
