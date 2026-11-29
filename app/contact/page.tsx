import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { mailLink } from '../../lib/mail-link';
import { mapAddress, openingHours, practiceName, publicEmail, publicPhone } from '../../content/business';
import { CopyEmail } from '../../components/copy-email';
import { JamstacksSupportForm } from '../../components/jamstacks-support-form';
import { PageHead } from '../../components/page-head';
import { practiceAddress, practiceHours } from '../../components/practice-details';
import { OpenBadge } from '../../components/open-badge';
import { GoogleMap } from '../../components/google-map';
import { LetterTray } from '../../components/art/letter-tray';
import { SectionHead } from '../../components/ledger';
import { absoluteUrl } from '../../lib/paths';
import { site } from '../../lib/site';
import { mapDirectionsUrl } from '../../lib/maps';

const enquiryIntroduction = "Tell us a little about your situation and we'll reply within two working days with a suggested package and fee. Nothing is agreed until you've seen our engagement letter.";

export const metadata: Metadata = {
  title: 'Ask for a fixed-fee quote',
  description: enquiryIntroduction,
  alternates: { canonical: absoluteUrl('/contact/') },
};

function DetailRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid gap-1 border-t border-rule py-5 sm:grid-cols-[7rem_minmax(0,1fr)] sm:gap-4">
      <dt className="pt-1 font-mono text-xs uppercase tracking-[0.14em] text-margin">{label}</dt>
      <dd>{children}</dd>
    </div>
  );
}

function Tips({ children }: { children: ReactNode }) {
  return (
    <ol role="list" className="mt-12 grid border-t-2 border-ink [counter-reset:enquiry-tip] md:grid-cols-2 md:gap-x-12 lg:ml-[13.5rem]">
      {children}
    </ol>
  );
}

function Tip({ children }: { children: ReactNode }) {
  return (
    <li className="flex items-baseline gap-5 border-b border-rule py-4 text-lg [counter-increment:enquiry-tip]">
      <span aria-hidden="true" className="tabular w-7 shrink-0 text-sm text-margin before:content-[counter(enquiry-tip,decimal-leading-zero)]" />
      <span>{children}</span>
    </li>
  );
}

export default function ContactPage() {
  const hosted = Boolean(site.jamstacksSite && site.jamstacksEmbedUrl);

  return (
    <>
      <PageHead folio="Contact" number="05" title="Ask for a fixed-fee quote" motif={<LetterTray size={260} />}>
        {enquiryIntroduction}
      </PageHead>

      <section aria-label="Contact details and enquiry form" className="ruled bg-bg py-16 [--ruling:2.5rem] sm:py-24">
        <div className="wrap grid items-start gap-14 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
          {/* Contact details: always visible, and first on mobile */}
          <aside aria-labelledby="direct-heading">
            <p className="eyebrow">Direct</p>
            <h2 id="direct-heading" className="headline mt-3 text-[clamp(1.75rem,3vw,2.5rem)]">
              {publicPhone ? 'Write to us or ring' : 'Write to us'}
            </h2>
            <dl className="mt-8 border-b border-rule">
              <DetailRow label="Email">
                <a href={mailLink(publicEmail)} className="text-link break-all text-lg">
                  {publicEmail}
                </a>
                <div className="mt-3 flex flex-wrap items-center gap-3">
                  <CopyEmail email={publicEmail} />
                </div>
              </DetailRow>
              {publicPhone && (
                <DetailRow label="Telephone">
                  <a href={`tel:${publicPhone.replace(/[^+0-9]/g, '')}`} className="tabular text-2xl text-ink no-underline hover:underline">
                    {publicPhone}
                  </a>
                  <p className="mt-1 text-sm text-muted">Answered by the team in York during office hours.</p>
                </DetailRow>
              )}
              {practiceAddress && <DetailRow label="Office">{practiceAddress}</DetailRow>}
              {practiceHours && (
                <DetailRow label="Hours">
                  {practiceHours}
                  <OpenBadge hours={openingHours} className="mt-3" />
                </DetailRow>
              )}
            </dl>
          </aside>

          {/* Enquiry on ruled notepaper with a red margin */}
          <section aria-labelledby="enquiry-heading" className="margin-rule relative bg-surface shadow-[0_30px_50px_-30px_rgb(var(--shadow)/0.55)] [--margin-x:1.5rem] sm:[--margin-x:2.75rem]">
            <div className="h-3 border-b border-dashed border-line" aria-hidden="true" />
            <div className="py-8 pl-10 pr-5 sm:py-10 sm:pl-16 sm:pr-10">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
                To: Ledger &amp; Lamp, Second floor, 21 High Petergate
              </p>
              <h2 id="enquiry-heading" className="mt-3 font-serif text-3xl">
                Your enquiry
              </h2>
              <p className="mt-2 text-muted">We reply within two working days with a suggested package and fee.</p>
              <div className="mt-8">
                {hosted ? (
                  <JamstacksSupportForm siteId={site.jamstacksSite} embedUrl={site.jamstacksEmbedUrl} email={publicEmail} />
                ) : (
                  <div className="border-y border-rule py-6">
                    <h3 className="font-serif text-xl">Email us your enquiry</h3>
                    <p className="mt-2 text-muted">
                      Send a note to{' '}
                      <a href={mailLink(publicEmail)} className="text-link break-all">
                        {publicEmail}
                      </a>{' '}and a partner will reply within two working days.
                    </p>
                  </div>
                )}
              </div>
              <p className="mt-8 border-l-2 border-margin pl-4 text-sm text-muted">
                <strong className="font-semibold text-ink">Please don't send sensitive details here.</strong>{' '}
                Please do not send UTR numbers, bank details or confidential documents through this form. An enquiry doesn't confirm a quote, meeting or engagement: we reply
                first, then send an engagement letter for you to review.
              </p>
            </div>
          </section>
        </div>
      </section>

      <section aria-labelledby="include-heading" className="grain bg-surface py-20 sm:py-24">
        <div className="wrap">
          <SectionHead eyebrow="Useful to include" title={<span id="include-heading">What helps us quote accurately</span>}>
            None of these are required. A line or two on each lets Ruth and Owen suggest the right package on first reading.
          </SectionHead>
          <Tips>
            <Tip>Whether you are a sole trader, landlord or limited company</Tip>
            <Tip>Rough annual turnover or number of properties</Tip>
            <Tip>Your year end and whether you are VAT registered</Tip>
            <Tip>Number of employees on payroll (if applicable)</Tip>
            <Tip>Any deadline you are worried about</Tip>
            <Tip>A good time or preferred method for us to call or reply</Tip>
          </Tips>
        </div>
      </section>

      {mapAddress && <section aria-labelledby="visit-heading" className="cloth py-20 sm:py-24">
        <div className="wrap grid items-center gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <div>
            <p className="eyebrow text-gilt">Visiting</p>
            <h2 id="visit-heading" className="headline mt-3 text-[clamp(1.75rem,3vw,2.5rem)]">
              Second floor, 21 High Petergate
            </h2>
            <p className="mt-5 text-lg text-muted">From York station, cross Lendal Bridge and follow Museum Street to Petergate; about 12 minutes on foot. We're two minutes' walk from the west front of York Minster.</p>
            <a className="entry-link mt-4" href={mapDirectionsUrl(mapAddress)}>Get directions</a>
          </div>
          <div className="border-2 border-gilt p-1.5">
            <div className="border border-gilt/60 p-1.5">
              <GoogleMap address={mapAddress} title={`Map of ${practiceName}, ${mapAddress}`} />
            </div>
          </div>
        </div>
      </section>}
    </>
  );
}
