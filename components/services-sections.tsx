import type { ReactNode } from 'react';
import { getServiceIcon } from './art/icons';
import { BankersLamp } from './art/bankers-lamp';
import { AudienceChips, LedgerRuleDivider } from './ledger';
import { services, type Service } from '../content/services';

function linesFor(lineId: string): Service[] {
  return services.filter(s => s.lineId === lineId);
}

/** Heading block for one service line: roman numeral and icon in the margin, title in the main column. */
function LineHead({
  numeral,
  icon,
  title,
  children,
  tone = 'paper',
}: {
  numeral: string;
  icon: string;
  title: ReactNode;
  children: ReactNode;
  tone?: 'paper' | 'cloth';
}) {
  return (
    <div className="grid gap-6 lg:grid-cols-[11rem_minmax(0,1fr)] lg:gap-10">
      <div className="flex items-center gap-5 lg:flex-col lg:items-start">
        <span className={`font-serif text-6xl leading-none lg:text-7xl ${tone === 'cloth' ? 'text-gilt' : 'text-margin'}`} aria-hidden="true">
          {numeral}
        </span>
        <span className="text-primary-ink">{getServiceIcon(icon, { size: 56 })}</span>
      </div>
      <div className="max-w-3xl">
        <h2 className="headline">{title}</h2>
        <p className="lede mt-4">{children}</p>
      </div>
    </div>
  );
}

/* Tax: ruled ledger list with "Suits" chips in the money column */
export function TaxLine({ title, children }: { title: ReactNode; children: ReactNode }) {
  return (
    <section id="tax" aria-label="Tax" className="grain scroll-mt-24 bg-surface py-20 sm:py-28">
      <div className="wrap">
        <LineHead numeral="I." icon="tax" title={title}>
          {children}
        </LineHead>
        <div className="mt-12 lg:ml-[13.5rem]">
          <div className="hidden grid-cols-[minmax(0,1fr)_16rem] border-b-2 border-ink pb-2 font-mono text-xs uppercase tracking-[0.14em] text-muted md:grid">
            <span>Service</span>
            <span>Suits</span>
          </div>
          <ul>
            {linesFor('tax').map(s => (
              <li key={s.id} className="grid gap-3 border-b border-rule py-6 md:grid-cols-[minmax(0,1fr)_16rem] md:gap-8">
                <div>
                  <h3 className="font-serif text-2xl">{s.name}</h3>
                  <p className="mt-1.5 max-w-xl text-muted">{s.description}</p>
                </div>
                <AudienceChips ids={s.suitsAudiences} className="md:pt-1.5" />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* Bookkeeping: a T-account of who does what, then the services as entries */
export function BookkeepingLine({ title, intro, children }: { title: ReactNode; intro: ReactNode; children: ReactNode }) {
  return (
    <section id="bookkeeping" aria-label="Bookkeeping" className="ruled scroll-mt-24 bg-bg py-20 [--ruling:2.5rem] sm:py-28">
      <div className="wrap">
        <LineHead numeral="II." icon="bookkeeping" title={title}>
          {intro}
        </LineHead>
        <div className="sheet grain mt-14 px-5 py-10 shadow-[0_30px_50px_-30px_rgb(var(--shadow)/0.5)] sm:px-10 lg:ml-[13.5rem]">
          {children}
        </div>
        <ul className="mt-12 grid gap-x-10 sm:grid-cols-2 lg:ml-[13.5rem]">
          {linesFor('bookkeeping').map(s => (
            <li key={s.id} className="border-t-2 border-ink py-5">
              <h3 className="font-serif text-xl">{s.name}</h3>
              <p className="mt-1.5 text-muted">{s.description}</p>
              <AudienceChips ids={s.suitsAudiences} className="mt-3" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function TAccount({ title, children }: { title: ReactNode; children: ReactNode }) {
  return (
    <div>
      <h3 className="text-center font-serif text-2xl sm:text-3xl">{title}</h3>
      <div className="mt-5 grid border-t-[3px] border-ink md:grid-cols-2">{children}</div>
    </div>
  );
}

function TSide({ side, label, note, children }: { side: 'Dr' | 'Cr'; label: ReactNode; note: ReactNode; children: ReactNode }) {
  const debit = side === 'Dr';
  return (
    <div className={`pt-5 pb-2 ${debit ? 'md:border-r-[3px] md:border-ink md:pr-8' : 'border-t border-rule md:border-t-0 md:pl-8'}`}>
      <div className="flex items-baseline justify-between gap-4 border-b border-rule pb-3">
        <p className="font-serif text-xl">
          <span className="tabular mr-2 text-sm text-margin">{side}</span>
          {label}
        </p>
        <p className="font-mono text-xs text-muted">{note}</p>
      </div>
      <ol className="mt-2">{children}</ol>
    </div>
  );
}

function TEntry({ children }: { children: ReactNode }) {
  return <li className="border-b border-rule py-3 leading-snug last:border-0">{children}</li>;
}

export const TAccountCard = Object.assign(TAccount, { Side: TSide, Entry: TEntry });

/* Advisory: the lamp lights a partner's note on the blotter */
export function AdvisoryLine({ title, intro, memo }: { title: ReactNode; intro: ReactNode; memo: ReactNode }) {
  return (
    <section id="advisory" aria-label="Advisory" className="cloth relative scroll-mt-24 overflow-hidden py-20 sm:py-28">
      <div className="wrap relative">
        <LineHead numeral="III." icon="advisory" title={title} tone="cloth">
          {intro}
        </LineHead>
        <div className="relative mt-16 lg:ml-[13.5rem]">
          <div className="pointer-events-none absolute -left-56 -top-28 hidden w-[17rem] xl:block" aria-hidden="true">
            <BankersLamp size={272} showGlow />
          </div>
          <div className="lamp-pool absolute -left-20 -top-20 size-[42rem]" aria-hidden="true" />
          <article className="sheet grain relative px-6 py-8 shadow-2xl sm:px-10 sm:py-10 lg:rotate-[-0.6deg]">
            <header className="flex flex-wrap items-baseline justify-between gap-3 border-b-[4px] border-double border-margin/70 pb-4">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">{memo}</p>
              <p className="font-mono text-xs text-primary-ink">Included in Company &amp; Advisory</p>
            </header>
            <ul className="mt-2 grid gap-x-10 sm:grid-cols-2">
              {linesFor('advisory').map((s, i) => (
                <li key={s.id} className="border-b border-rule py-5">
                  <p className="flex items-baseline gap-3">
                    <span className="tabular text-sm text-margin">{i + 1}.</span>
                    <span className="font-serif text-xl">{s.name}</span>
                  </p>
                  <p className="mt-1.5 pl-7 text-muted">{s.description}</p>
                  <AudienceChips ids={s.suitsAudiences} className="mt-3 pl-7" />
                </li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}

/* Who we work with: manila file folders with staggered index tabs */
export function SectorFiles({ children }: { children: ReactNode }) {
  return (
    <section aria-label="Who we work with" className="grain bg-surface py-20 sm:py-28">
      <div className="wrap">{children}</div>
    </section>
  );
}

function SectorGrid({ children }: { children: ReactNode }) {
  return <ul className="mt-14 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">{children}</ul>;
}

function SectorFile({ index, title, children }: { index: number; title: ReactNode; children: ReactNode }) {
  const offset = ['left-0', 'left-[30%]', 'left-[60%]'][index % 3];
  return (
    <li className="sheet group relative bg-manila pt-1 shadow-[0_18px_30px_-22px_rgba(0,0,0,.6)] transition-transform duration-200 hover:-translate-y-1">
      <span className={`absolute -top-7 ${offset} rounded-t-md bg-manila px-4 py-1.5 font-mono text-xs uppercase tracking-[0.12em] text-[#4d3a10]`}>
        File {String(index + 1).padStart(2, '0')}
      </span>
      <div className="border-t border-[#c9b47a] px-6 pb-7 pt-5">
        <h3 className="font-serif text-2xl">{title}</h3>
        <p className="mt-2 text-[#3d4658]">{children}</p>
      </div>
    </li>
  );
}

export const Sectors = Object.assign(SectorFiles, { Grid: SectorGrid, File: SectorFile });

/* Before we start: a narrow letter with numbered paragraphs */
export function BeforeWeStart({ children }: { children: ReactNode }) {
  return (
    <section aria-label="Before we start" className="blotter py-20 sm:py-28">
      <div className="wrap">
        <article className="sheet margin-rule ruled grain mx-auto max-w-3xl px-6 py-12 shadow-2xl [--margin-x:2.25rem] [--ruling:2rem] sm:px-16 sm:[--margin-x:3.5rem]">
          <div className="pl-6 sm:pl-4">{children}</div>
        </article>
      </div>
    </section>
  );
}

function LetterPoint({ number, title, children }: { number: string; title: ReactNode; children: ReactNode }) {
  return (
    <li className="grid grid-cols-[2rem_1fr] gap-x-3 py-4">
      <span className="tabular pt-1 text-sm text-margin">{number}</span>
      <div>
        <h3 className="font-serif text-xl">{title}</h3>
        <p className="mt-1 text-muted">{children}</p>
      </div>
    </li>
  );
}

export const Letter = Object.assign(BeforeWeStart, { Point: LetterPoint });

/* Closing strip shared by inner pages */
export function ClosingStrip({ children, action }: { children: ReactNode; action: ReactNode }) {
  return (
    <section className="grain bg-surface py-16 sm:py-20">
      <div className="wrap">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">{children}</div>
          <div className="shrink-0">{action}</div>
        </div>
        <LedgerRuleDivider className="mt-12" />
      </div>
    </section>
  );
}
