import type { Metadata } from 'next';
import { PageHead } from '../../components/page-head';
import { ReceiptSpike } from '../../components/art/receipt-spike';
import { SiteLink } from '../../components/site-link';
import { SectionHead } from '../../components/ledger';
import { PackageNotes, InclusionLedger, OneOffReceipt, FeeRulesList } from '../../components/fees-sections';
import { ClosingStrip } from '../../components/services-sections';

export const metadata: Metadata = {
  title: 'Fixed fees',
  description:
    'Fixed monthly fee packages and one-off fees for sole traders, landlords and limited companies in York. Prices exclude VAT at 20%.',
};

export default function FeesPage() {
  return (
    <>
      <PageHead folio="Fixed fees" number="03" title="Predictable monthly fees. No hourly billing." motif={<ReceiptSpike size={190} />}>
        Accountancy fees should never be a surprise. Choose a fixed monthly package for how your business is set
        up, or a one-off fee for a single job. All prices exclude VAT at 20%.
      </PageHead>

      <PackageNotes>
        <SectionHead eyebrow={<span className="text-gilt">Monthly packages</span>} title="Four fee notes, each agreed before we start">
          Prices are in pounds and exclude VAT at 20%. Fees are billed monthly by direct debit on the 1st of each
          month.
        </SectionHead>
      </PackageNotes>

      <InclusionLedger>
        <SectionHead eyebrow="Side by side" title="What's included in each package">
          Every monthly package includes direct email and telephone contact with Ruth Calloway and Owen Pryce.
        </SectionHead>
      </InclusionLedger>

      <OneOffReceipt footnote="Additional fees apply for expedited 48-hour filing.">
        <SectionHead eyebrow="One-off fees" title="A single job, at a single price" className="lg:grid-cols-1!">
          For people and businesses who don't need an ongoing package. Each one-off job is quoted and agreed
          upfront.
        </SectionHead>
      </OneOffReceipt>

      <FeeRulesList>
        <SectionHead eyebrow={<span className="text-gilt">The small print</span>} title="How our fees work" className="mb-10" />
        <FeeRulesList.Rule note="VAT" title="Prices exclude VAT at 20%">
          Every package price and one-off fee is shown before UK VAT at the standard rate of 20%. You'll receive a
          VAT invoice each month.
        </FeeRulesList.Rule>
        <FeeRulesList.Rule note="Turnover limits" title="If you grow past the limit, we'll tell you first">
          If your business grows beyond your package's turnover limit, we'll talk it through with you well before
          your monthly fee changes.
        </FeeRulesList.Rule>
        <FeeRulesList.Rule note="Not included" title="Quoted separately">
          HMRC enquiries and investigations, R&amp;D claims and cross-border group restructures are outside the
          monthly packages and are quoted separately.
        </FeeRulesList.Rule>
      </FeeRulesList>

      <ClosingStrip
        action={
          <SiteLink href="/contact/" className="button">
            Ask for a fixed-fee quote
          </SiteLink>
        }
      >
        <h2 className="headline text-[clamp(1.75rem,3vw,2.5rem)]">Which package suits your business?</h2>
        <p className="lede mt-3">
          Send us a note of your annual turnover and payroll and we'll reply within two working days.
        </p>
      </ClosingStrip>
    </>
  );
}
