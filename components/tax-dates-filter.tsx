"use client";

import { useEffect, useMemo, useState } from 'react';
import { taxDates, getLondonYMD, formatTaxDateDisplay, type TaxDate } from '../content/tax-dates';
import { audiences } from '../content/audiences';
import { BankersLamp } from './art/bankers-lamp';
import { IconTick } from './art/icons';
import { AudienceChips } from './ledger';

const kindColour: Record<TaxDate['kind'], string> = {
  payment: 'text-margin',
  return: 'text-primary-ink',
  milestone: 'text-muted',
};

function countFor(id: string) {
  return id === 'all' ? taxDates.length : taxDates.filter(d => (d.audienceIds as readonly string[]).includes(id)).length;
}

/**
 * The tax date ledger. Static output lists every date plainly. In the browser, index tabs filter by
 * audience, past rows fade, and the lamp lights the next row; London's date refreshes every minute.
 */
export function TaxDatesInteractiveLedger() {
  const [mounted, setMounted] = useState(false);
  const [selected, setSelected] = useState<string>('all');
  const [announcement, setAnnouncement] = useState('');
  const [today, setToday] = useState('');

  useEffect(() => {
    setMounted(true);
    const update = () => setToday(getLondonYMD(new Date()));
    update();
    const timer = setInterval(update, 60_000);
    return () => clearInterval(timer);
  }, []);

  const visible = useMemo(
    () => (!mounted || selected === 'all' ? taxDates : taxDates.filter(d => (d.audienceIds as readonly string[]).includes(selected))),
    [mounted, selected],
  );

  const nextId = useMemo(() => (mounted && today ? visible.find(d => d.date >= today)?.id ?? null : null), [mounted, today, visible]);

  const months = useMemo(() => {
    const map = new Map<string, TaxDate[]>();
    for (const d of visible) {
      const { month, year } = formatTaxDateDisplay(d.date);
      const key = `${month} ${year}`;
      map.set(key, [...(map.get(key) ?? []), d]);
    }
    return Array.from(map.entries());
  }, [visible]);

  const choose = (id: string, name: string) => {
    setSelected(id);
    const count = countFor(id);
    setAnnouncement(id === 'all' ? `${count} dates for everyone` : `${count} ${count === 1 ? 'date' : 'dates'} for ${name.toLowerCase()}`);
  };

  const tabs = [{ id: 'all', name: 'All' }, ...audiences];

  return (
    <div>
      <div aria-live="polite" aria-atomic="true" className="sr-only">
        {announcement}
      </div>

      {mounted && (
        <div className="no-print">
          <p id="tax-filter-label" className="eyebrow mb-3">
            Who is affected?
          </p>
          <div role="group" aria-labelledby="tax-filter-label" className="-mb-px flex gap-1 overflow-x-auto px-2 pt-2 sm:flex-wrap sm:overflow-visible">
            {tabs.map(t => (
              <button
                key={t.id}
                type="button"
                aria-pressed={selected === t.id}
                onClick={() => choose(t.id, t.name)}
                className="index-tab shrink-0 whitespace-nowrap"
              >
                {t.name} <span className="tabular text-muted">{countFor(t.id)}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="sheet grain relative shadow-[0_30px_50px_-30px_rgb(var(--shadow)/0.55)]">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b-[4px] border-double border-margin/70 px-5 py-4 font-mono text-xs uppercase tracking-[0.14em] text-muted sm:px-8">
          <span>Key UK dates · 2026/27 – 2027/28</span>
          <span>{mounted ? `${visible.length} of ${taxDates.length} shown` : 'UK time'}</span>
        </div>

        {months.map(([month, items]) => (
          <section key={month} aria-label={month} className="tax-date-month grid border-b border-rule last:border-b-0 md:grid-cols-[8rem_minmax(0,1fr)]">
            <h2 className="tabular border-b border-rule px-5 pb-2 pt-5 whitespace-nowrap text-sm font-medium tracking-[0.08em] text-margin md:border-b-0 md:border-r-[4px] md:border-double md:border-r-margin/60 md:px-6 md:pt-6">
              {month}
            </h2>
            <ol>
              {items.map(item => {
                const d = formatTaxDateDisplay(item.date);
                const past = mounted && !!today && item.date < today;
                const next = item.id === nextId;
                return (
                  <li
                    key={item.id}
                    className={`tax-date-row relative grid grid-cols-[4.5rem_minmax(0,1fr)] gap-x-4 gap-y-3 border-b border-rule px-5 py-6 last:border-b-0 sm:grid-cols-[5rem_minmax(0,1fr)_8rem] sm:px-8 ${past ? 'opacity-55' : ''}`}
                  >
                    {next && <div className="lit-row absolute inset-0" aria-hidden="true" />}
                    {next && (
                      <div className="pointer-events-none absolute -left-[7.4rem] top-[4.75rem] hidden w-28 md:block" aria-hidden="true">
                        <BankersLamp size={112} showGlow />
                      </div>
                    )}
                    <p className="relative">
                      <span className="tabular block text-4xl font-medium leading-none">{d.day}</span>
                      <span className="tabular mt-1 block text-xs text-muted">
                        {d.month} {d.year}
                      </span>
                    </p>
                    <div className="relative">
                      {next && <p className="eyebrow mb-1">Next date</p>}
                      <h3 className="font-serif text-xl leading-snug">
                        {item.title} <span className="tabular whitespace-nowrap text-xs text-muted">({item.taxYear})</span>
                      </h3>
                      <p className="mt-1 max-w-2xl text-muted">{item.detail}</p>
                      <AudienceChips ids={item.audienceIds} className="mt-3" />
                    </div>
                    <div className="relative col-start-2 flex items-center gap-3 sm:col-start-3 sm:flex-col sm:items-end sm:justify-start">
                      <span className={`stamp ${kindColour[item.kind]}`}>{item.kind}</span>
                      {past && (
                        <span className="inline-flex items-center gap-1 font-mono text-xs text-primary-ink">
                          <IconTick size={14} /> passed
                        </span>
                      )}
                    </div>
                  </li>
                );
              })}
            </ol>
          </section>
        ))}
      </div>
    </div>
  );
}
