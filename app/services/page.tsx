import type { Metadata } from 'next';
import { PageHead } from '../../components/page-head';
import { LedgerSpines } from '../../components/art/ledger-spines';
import { SiteLink } from '../../components/site-link';
import { SectionHead } from '../../components/ledger';
import {
  TaxLine,
  BookkeepingLine,
  TAccountCard,
  AdvisoryLine,
  Sectors,
  Letter,
  ClosingStrip,
} from '../../components/services-sections';

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Accountancy, tax and advisory services on fixed monthly fees for sole traders, landlords and owner-managed companies across Yorkshire.',
};

export default function ServicesPage() {
  return (
    <>
      <PageHead folio="Services" number="02" title="Accounts, tax returns and advice for small businesses" motif={<LedgerSpines />}>
        We organise the practice around three disciplines: tax, tidy monthly bookkeeping and direct advice from a
        partner. Every service is provided on a known fixed fee.
      </PageHead>

      <TaxLine title="Tax">
        Returns calculated, reviewed by a partner and filed online with HMRC. We explain your tax bill in plain
        numbers months before the payment falls due.
      </TaxLine>

      <BookkeepingLine
        title="Bookkeeping and accounts"
        intro="Cloud records reconciled every month. We match bank feeds, sort allowable expenses and prepare year-end accounts for Companies House."
      >
        <TAccountCard title="The monthly bookkeeping account">
          <TAccountCard.Side side="Dr" label="You do" note="about 15 minutes a month">
            <TAccountCard.Entry>
              Snap receipts or upload invoices to your cloud bookkeeping app (Xero, FreeAgent or QuickBooks).
            </TAccountCard.Entry>
            <TAccountCard.Entry>
              Connect your business bank feed and answer our monthly email about unusual transactions.
            </TAccountCard.Entry>
            <TAccountCard.Entry>Approve the payroll summary each pay run before we send the RTI submission.</TAccountCard.Entry>
          </TAccountCard.Side>
          <TAccountCard.Side side="Cr" label="We do" note="every month">
            <TAccountCard.Entry>
              Reconcile bank accounts, merchant feeds and credit card statements to the penny.
            </TAccountCard.Entry>
            <TAccountCard.Entry>Review allowable expenses and capital allowances so you don't overpay tax.</TAccountCard.Entry>
            <TAccountCard.Entry>
              Run payroll, send auto-enrolment pension reports and file year-end accounts at Companies House.
            </TAccountCard.Entry>
          </TAccountCard.Side>
        </TAccountCard>
      </BookkeepingLine>

      <AdvisoryLine
        title="Advisory"
        intro="A partner across the table for the bigger decisions: how to pay yourself, whether to incorporate, and seeing cash coming before it's needed."
        memo="Partner's note · Ruth Calloway & Owen Pryce"
      />

      <Sectors>
        <SectionHead eyebrow="Who we work with" title="Owner-managed businesses across Yorkshire">
          We work best with businesses where the owner wants a direct relationship with the person doing their
          accounts.
        </SectionHead>
        <Sectors.Grid>
          <Sectors.File index={0} title="Trades and construction">
            CIS deductions, materials VAT, subcontractor statements and project cash-flow.
          </Sectors.File>
          <Sectors.File index={1} title="Creative freelancers">
            Making Tax Digital for Income Tax, deductible home office costs, and quarterly payment planning.
          </Sectors.File>
          <Sectors.File index={2} title="Property landlords">
            Mortgage interest relief restriction (Section 24), capital gains reports on disposal, and rental accounts.
          </Sectors.File>
          <Sectors.File index={3} title="Hospitality and retail">
            EPOS reconciliation, VAT flat rate vs standard scheme, and high-frequency supplier payments.
          </Sectors.File>
          <Sectors.File index={4} title="Healthcare locums">
            IR35 status determinations, NHS pension tier forms, and optimal dividend extraction.
          </Sectors.File>
          <Sectors.File index={5} title="Online businesses">
            Shopify, Amazon and Stripe automated reconciliation, EU OSS VAT, and currency handling.
          </Sectors.File>
        </Sectors.Grid>
      </Sectors>

      <Letter>
        <p className="eyebrow">Before we start</p>
        <h2 className="headline mt-3 text-[clamp(1.75rem,3vw,2.5rem)]">How we begin working together</h2>
        <p className="mt-4 text-muted">
          Nothing is charged and no work begins until these three steps are done.
        </p>
        <ol className="mt-4">
          <Letter.Point number="01" title="An engagement letter">
            It sets out exactly what your package includes and your fixed monthly fee, in writing. Nothing is
            binding until you sign it.
          </Letter.Point>
          <Letter.Point number="02" title="Identity checks">
            UK anti-money-laundering rules mean we check your photo ID and proof of address before we act for you
            with HMRC or Companies House.
          </Letter.Point>
          <Letter.Point number="03" title="Switching accountants">
            Moving from another accountant? We write to your old accountant for you to ask for professional
            clearance and last year's working papers.
          </Letter.Point>
        </ol>
      </Letter>

      <ClosingStrip
        action={
          <SiteLink href="/contact/" className="button">
            Ask for a fixed-fee quote
          </SiteLink>
        }
      >
        <h2 className="headline text-[clamp(1.75rem,3vw,2.5rem)]">Not sure which services you need?</h2>
        <p className="lede mt-3">Tell us how your business is set up and we'll suggest a package and a fixed fee.</p>
      </ClosingStrip>
    </>
  );
}
