"use client";

import { useEffect, useState } from 'react';
import {
  taxDates,
  findNextTaxDate,
  formatTaxDateDisplay,
  taxDisclaimer,
  type NextTaxDateInfo,
} from '../content/tax-dates';
import { BankersLamp } from './art/bankers-lamp';
import { AudienceChips, Arrow } from './ledger';
import { SiteLink } from './site-link';

/**
 * Signature element: the banker's lamp lights a single ledger row, the next key tax date.
 * Without JavaScript (and before hydration) the band lists the first three dates with no relative
 * text. Once mounted it picks the next London date and refreshes every minute.
 */
export function TaxDateLampBand() {
  const [mounted, setMounted] = useState(false);
  const [nextInfo, setNextInfo] = useState<NextTaxDateInfo | null>(null);

  useEffect(() => {
    setMounted(true);
    const update = () => setNextInfo(findNextTaxDate(taxDates, new Date()));
    update();
    const interval = setInterval(update, 60_000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section aria-labelledby="next-date-heading" className="cloth relative overflow-hidden py-16 sm:py-20">
      <div className="gilt-fillet absolute inset-x-0 top-3 opacity-70" aria-hidden="true" />
      <div className="gilt-fillet absolute inset-x-0 bottom-3 opacity-70" aria-hidden="true" />
      <div className="wrap relative">
        {!mounted ? <StaticDates /> : nextInfo ? <LitRow info={nextInfo} /> : <ComingSoon />}
        <p className="mt-8 text-sm text-muted lg:pl-[13rem]">{taxDisclaimer}</p>
      </div>
    </section>
  );
}

function BandHeader({ title }: { title: string }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4 lg:pl-[13rem]">
      <div>
        <p className="eyebrow text-gilt">The next date in the ledger</p>
        <h2 id="next-date-heading" className="mt-2 font-serif text-2xl sm:text-3xl">
          {title}
        </h2>
      </div>
      <SiteLink href="/tax-dates/" className="entry-link text-gilt">
        All key dates <Arrow />
      </SiteLink>
    </div>
  );
}

function StaticDates() {
  return (
    <>
      <BandHeader title="Key dates for 2026/27" />
      <ol className="sheet mt-8 divide-y divide-rule shadow-2xl lg:ml-[13rem]">
        {taxDates.slice(0, 3).map(item => (
          <li key={item.id} className="grid gap-2 px-6 py-5 sm:grid-cols-[10rem_1fr] sm:gap-6">
            <span className="tabular text-lg font-medium text-primary-ink">{formatTaxDateDisplay(item.date).full}</span>
            <span>
              <span className="block font-serif text-lg">{item.title}</span>
              <span className="block text-[0.9375rem] text-muted">{item.detail}</span>
            </span>
          </li>
        ))}
      </ol>
    </>
  );
}

function ComingSoon() {
  return (
    <>
      <BandHeader title="New dates coming soon" />
      <div className="sheet mt-8 flex flex-col items-start gap-5 px-6 py-8 shadow-2xl sm:flex-row sm:items-center sm:justify-between lg:ml-[13rem]">
        <p className="max-w-xl text-muted">
          We're preparing the next year's filing and payment dates. If a deadline is worrying you, ask us.
        </p>
        <SiteLink href="/contact/" className="button">
          Ask about your deadlines
        </SiteLink>
      </div>
    </>
  );
}

function LitRow({ info }: { info: NextTaxDateInfo }) {
  const { date, relativeLabel } = info;
  const d = formatTaxDateDisplay(date.date);
  return (
    <>
      <BandHeader title={date.title} />
      <div className="relative mt-10">
        {/* The lamp stands in the margin and its light falls across the row */}
        <div className="pointer-events-none absolute -left-10 -top-24 hidden w-[15rem] lg:block" aria-hidden="true">
          <BankersLamp size={240} showGlow />
        </div>
        <div className="lamp-pool absolute left-0 top-1/2 h-[28rem] w-[48rem] -translate-y-1/2 lg:left-24" aria-hidden="true" />

        <article className="sheet relative grid shadow-2xl sm:grid-cols-[auto_1fr] lg:ml-[13rem] lg:grid-cols-[auto_1fr_auto]">
          <div className="lit-row absolute inset-0" aria-hidden="true" />
          <div className="relative flex items-end gap-4 border-b border-rule px-6 pb-5 pt-6 sm:border-b-0 sm:border-r-[4px] sm:border-double sm:border-r-margin/70 sm:px-8">
            <span className="tabular text-[4.5rem] font-medium leading-[0.8] tracking-tight sm:text-[5.5rem]">{d.day}</span>
            <span className="tabular pb-1 text-lg leading-tight">
              {d.month}
              <br />
              <span className="text-muted">{d.year}</span>
            </span>
          </div>
          <div className="relative px-6 py-6 sm:px-8">
            <p className="flex flex-wrap items-center gap-3">
              <span className="stamp text-margin">{date.kind}</span>
              <span className="font-mono text-xs text-muted">Tax year {date.taxYear}</span>
            </p>
            <p className="mt-3 max-w-xl text-lg leading-snug">{date.detail}</p>
            <AudienceChips ids={date.audienceIds} className="mt-4" />
          </div>
          <div className="relative flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-rule px-6 py-5 sm:col-span-2 lg:col-span-1 lg:flex-col lg:items-end lg:justify-center lg:border-l lg:border-t-0 lg:px-8">
            <p className="tabular whitespace-nowrap text-2xl font-medium text-primary-ink">{relativeLabel}</p>
            <SiteLink href="/tax-dates/" className="entry-link whitespace-nowrap">
              In the calendar <Arrow />
            </SiteLink>
          </div>
        </article>
      </div>
    </>
  );
}
