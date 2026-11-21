import { SiteLink } from '../components/site-link';
import {
  Hero,
  ServicesLedger,
  FeesBlotter,
  HowItWorks,
  ThePractice,
  ClosingNote,
} from '../components/home-sections';
import { TaxDateLampBand } from '../components/tax-date-lamp';
import { SectionHead, Arrow } from '../components/ledger';
import { business } from '../content/business';
import { packages, formatPounds } from '../content/packages';

const lowestFee = formatPounds(Math.min(...packages.map(p => p.pricePence)));

export default function HomePage() {
  return (
    <>
      <Hero>
        <Hero.Copy>
          <Hero.Eyebrow>York · Est. 2009</Hero.Eyebrow>
          <Hero.Heading>
            Fixed fees. Filed on time. No surprises in <span className="double-under">January.</span>
          </Hero.Heading>
          <Hero.Introduction>
            We're a York practice keeping the books, tax returns and payroll of 400-odd sole traders, landlords
            and small companies. You'll know your fee before we start and your deadlines before they arrive.
          </Hero.Introduction>
          <Hero.Actions>
            <SiteLink href="/contact/" className="button">
              Ask for a fixed-fee quote
            </SiteLink>
            <SiteLink href="/tax-dates/" className="entry-link">
              See the next tax date <Arrow />
            </SiteLink>
          </Hero.Actions>
          <Hero.Facts>
            <Hero.Fact label="Clients">400-odd</Hero.Fact>
            <Hero.Fact label="Fees from">{lowestFee} +VAT</Hero.Fact>
            <Hero.Fact label="Reply within">2 days</Hero.Fact>
          </Hero.Facts>
        </Hero.Copy>
        <Hero.Artwork />
      </Hero>

      <TaxDateLampBand />

      <ServicesLedger>
        <SectionHead
          eyebrow="What we do"
          title="Accounts, tax and guidance under one roof"
          action={
            <SiteLink href="/services/" className="entry-link">
              All services <Arrow />
            </SiteLink>
          }
        >
          Three disciplines, run as clear, recurring services. We don't bill by the six-minute interval, so pick
          up the phone whenever you need advice.
        </SectionHead>
        <ServicesLedger.Columns />
      </ServicesLedger>

      <FeesBlotter>
        <SectionHead
          eyebrow={<span className="text-gilt">Fixed monthly fees</span>}
          title="Known fees, agreed in advance"
          action={
            <SiteLink href="/fees/" className="entry-link">
              Compare all packages <Arrow />
            </SiteLink>
          }
        >
          Choose the package that matches how your business is set up. Every price is shown before VAT, and
          every package includes software set-up and email answers within two working days.
        </SectionHead>
        <FeesBlotter.Notes />
      </FeesBlotter>

      <HowItWorks>
        <SectionHead eyebrow="How it works" title="From last year's figures to balanced books">
          Three steps, written the way we'd write them in the ledger.
        </SectionHead>
        <HowItWorks.Steps>
          <HowItWorks.Step number="01" title="Brought forward">
            Send us a note of your figures, how your business is set up and last year's accounts. We review
            everything within two working days.
          </HowItWorks.Step>
          <HowItWorks.Step number="02" title="Reconciled">
            We agree a fixed monthly fee, write to your previous accountant if you have one, and tidy your cloud
            bookkeeping.
          </HowItWorks.Step>
          <HowItWorks.Step number="03" title="Filed">
            Every return prepared, checked and filed on time, with reminders well before each payment is due.
          </HowItWorks.Step>
        </HowItWorks.Steps>
      </HowItWorks>

      <ThePractice>
        <div>
          <ThePractice.Story eyebrow="The practice" title="A small team that knows your numbers">
            <p>
              Ruth Calloway and Owen Pryce opened the office on High Petergate in 2009. We keep our client list at
              around 400 businesses across North Yorkshire, so you always speak to someone who understands your
              trade.
            </p>
            <p>
              Whether you're untangling years of shoebox receipts, incorporating a growing business or preparing
              for quarterly Making Tax Digital updates, we handle the compliance so you can run your business.
            </p>
          </ThePractice.Story>
          <ThePractice.Figures>
            <ThePractice.Figure value="400+">clients across Yorkshire</ThePractice.Figure>
            <ThePractice.Figure value="17">years on High Petergate</ThePractice.Figure>
            <ThePractice.Figure value="2">working days to reply</ThePractice.Figure>
          </ThePractice.Figures>
        </div>
        <ThePractice.Door />
      </ThePractice>

      <ClosingNote>
        <p className="eyebrow">Enquiries</p>
        <h2 className="headline mt-4">Send us a note of your figures</h2>
        <p className="lede mt-5 max-w-xl">
          Tell us about your business and we'll reply within two working days with a suggested package and a
          fixed quote. Nothing is agreed until you've seen our engagement letter.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
          <SiteLink href="/contact/" className="button">
            Ask for a fixed-fee quote
          </SiteLink>
          <a href={`mailto:${business.email}`} className="text-link break-all">
            {business.email}
          </a>
        </div>
      </ClosingNote>
    </>
  );
}
