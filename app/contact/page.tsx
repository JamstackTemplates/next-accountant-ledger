import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { business } from '../../content/business';
import { CopyEmail } from '../../components/copy-email';
import { JamstacksSupportForm } from '../../components/jamstacks-support-form';
import { PageHead } from '../../components/page-head';
import { OpenBadge } from '../../components/open-badge';
import { GoogleMap } from '../../components/google-map';
import { LetterTray } from '../../components/art/letter-tray';
import { SectionHead } from '../../components/ledger';
import { absoluteUrl } from '../../lib/paths';
import { site } from '../../lib/site';

export const metadata: Metadata = {
  title: 'Ask for a fixed-fee quote',
  description: business.enquiries.introduction,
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

export default function ContactPage() {
  const hosted = Boolean(site.jamstacksSite && site.jamstacksEmbedUrl);
  const { address } = business;
  const fullAddress = `${address.streetAddress}, ${address.addressLocality} ${address.postalCode}, ${address.addressCountry}`;

  return (
    <>
      <PageHead folio="Contact" number="05" title={business.enquiries.title} motif={<LetterTray size={260} />}>
        {business.enquiries.introduction}
      </PageHead>

      <section aria-label="Contact details and enquiry form" className="ruled bg-bg py-16 [--ruling:2.5rem] sm:py-24">
        <div className="wrap grid items-start gap-14 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
          {/* Contact details: always visible, and first on mobile */}
          <aside aria-labelledby="direct-heading">
            <p className="eyebrow">Direct</p>
            <h2 id="direct-heading" className="headline mt-3 text-[clamp(1.75rem,3vw,2.5rem)]">
              Write to us or ring
            </h2>
            <dl className="mt-8 border-b border-rule">
              <DetailRow label="Email">
                <a href={`mailto:${business.email}`} className="text-link break-all text-lg">
                  {business.email}
                </a>
                <div className="mt-3 flex flex-wrap items-center gap-3">
                  <CopyEmail email={business.email} />
                </div>
              </DetailRow>
              <DetailRow label="Telephone">
                <a href={`tel:${business.phone.replace(/\s/g, '')}`} className="tabular text-2xl text-ink no-underline hover:underline">
                  {business.phoneDisplay}
                </a>
                <p className="mt-1 text-sm text-muted">Answered by the team in York during office hours.</p>
              </DetailRow>
              <DetailRow label="Office">
                <address className="not-italic leading-relaxed">
                  {address.streetAddress}
                  <br />
                  {address.addressLocality} <span className="tabular">{address.postalCode}</span>
                </address>
                <p className="mt-1 text-sm text-primary-ink">{address.landmark}</p>
              </DetailRow>
              <DetailRow label="Hours">
                <table className="tabular w-full max-w-xs text-sm">
                  <caption className="sr-only">Office hours</caption>
                  <tbody>
                    <tr>
                      <th scope="row" className="py-0.5 text-left font-normal">Monday–Thursday</th>
                      <td className="text-right">08:30–17:30</td>
                    </tr>
                    <tr>
                      <th scope="row" className="py-0.5 text-left font-normal">Friday</th>
                      <td className="text-right">08:30–16:00</td>
                    </tr>
                    <tr className="text-muted">
                      <th scope="row" className="py-0.5 text-left font-normal">Saturday–Sunday</th>
                      <td className="text-right">Closed</td>
                    </tr>
                  </tbody>
                </table>
                <OpenBadge hours={business.hours} className="mt-3" />
              </DetailRow>
            </dl>
          </aside>

          {/* Enquiry on ruled notepaper with a red margin */}
          <section aria-labelledby="enquiry-heading" className="margin-rule relative bg-surface shadow-[0_30px_50px_-30px_rgb(var(--shadow)/0.55)] [--margin-x:1.5rem] sm:[--margin-x:2.75rem]">
            <div className="h-3 border-b border-dashed border-line" aria-hidden="true" />
            <div className="py-8 pl-10 pr-5 sm:py-10 sm:pl-16 sm:pr-10">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
                To: Ledger &amp; Lamp, {address.streetAddress}
              </p>
              <h2 id="enquiry-heading" className="mt-3 font-serif text-3xl">
                Your enquiry
              </h2>
              <p className="mt-2 text-muted">We reply within two working days with a suggested package and fee.</p>
              <div className="mt-8">
                {hosted ? (
                  <JamstacksSupportForm siteId={site.jamstacksSite} embedUrl={site.jamstacksEmbedUrl} email={business.email} />
                ) : (
                  <div className="border-y border-rule py-6">
                    <h3 className="font-serif text-xl">Email us your enquiry</h3>
                    <p className="mt-2 text-muted">
                      Send a note to{' '}
                      <a href={`mailto:${business.email}`} className="text-link break-all">
                        {business.email}
                      </a>{' '}
                      and a partner will reply within two working days.
                    </p>
                  </div>
                )}
              </div>
              <p className="mt-8 border-l-2 border-margin pl-4 text-sm text-muted">
                <strong className="font-semibold text-ink">Please don't send sensitive details here.</strong>{' '}
                {business.enquiries.privacyNote} An enquiry doesn't confirm a quote, meeting or engagement: we reply
                first, then send an engagement letter for you to review.
              </p>
            </div>
          </section>
        </div>
      </section>

      <section aria-labelledby="include-heading" className="grain bg-surface py-20 sm:py-24">
        <div className="wrap">
          <SectionHead eyebrow="Useful to include" title={<span id="include-heading">What helps us quote accurately</span>}>
            None of these are required. A line or two on each lets Ruth and Owen suggest the right package on first
            reading.
          </SectionHead>
          <ol className="mt-12 grid border-t-2 border-ink md:grid-cols-2 md:gap-x-12 lg:ml-[13.5rem]">
            {business.enquiries.usefulToInclude.map((tip, i) => (
              <li key={tip} className="flex items-baseline gap-5 border-b border-rule py-4 text-lg">
                <span className="tabular w-7 shrink-0 text-sm text-margin">{String(i + 1).padStart(2, '0')}</span>
                <span>{tip}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="visit-heading" className="cloth py-20 sm:py-24">
        <div className="wrap grid items-center gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <div>
            <p className="eyebrow text-gilt">Visiting</p>
            <h2 id="visit-heading" className="headline mt-3 text-[clamp(1.75rem,3vw,2.5rem)]">
              Second floor, 21 High Petergate
            </h2>
            <p className="mt-5 text-lg text-muted">
              From York station, cross Lendal Bridge and follow Museum Street to Petergate; about 12 minutes on foot.
              We're two minutes' walk from the west front of York Minster.
            </p>
          </div>
          <div className="border-2 border-gilt p-1.5">
            <div className="border border-gilt/60 p-1.5">
              <GoogleMap address={fullAddress} title="Map of Ledger & Lamp Accounting, 21 High Petergate, York" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
