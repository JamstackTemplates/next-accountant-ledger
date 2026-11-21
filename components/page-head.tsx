import type { ReactNode } from 'react';

/**
 * Inner-page head styled as a ledger's spine: navy book cloth, a gilt-tooled folio label carrying
 * the page number, the title large, and the page's own object drawn on the right.
 */
export function PageHead({
  folio,
  number,
  title,
  children,
  motif,
}: {
  /** Short label, for example "Services". */
  folio: string;
  /** Folio number shown on the spine label, for example "02". */
  number: string;
  title: ReactNode;
  children?: ReactNode;
  motif?: ReactNode;
}) {
  return (
    <section className="cloth relative overflow-hidden">
      <div className="lamp-pool absolute -right-32 top-1/2 size-[40rem] -translate-y-1/2 opacity-70" aria-hidden="true" />
      <div className="wrap relative grid gap-10 py-14 sm:py-20 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center lg:gap-16">
        <div className="flex gap-6 sm:gap-10">
          {/* Spine label */}
          <div className="hidden w-24 shrink-0 self-start border border-gilt p-1 sm:block" aria-hidden="true">
            <div className="flex flex-col items-center border border-gilt/70 px-2 py-4 text-gilt">
              <span className="font-mono text-[0.625rem] uppercase tracking-[0.24em]">Folio</span>
              <span className="tabular mt-1 text-4xl font-medium leading-none">{number}</span>
              <span className="mt-3 h-[4px] w-10 border-y border-gilt" />
            </div>
          </div>
          <div className="min-w-0">
            <p className="eyebrow text-gilt">
              <span className="sm:hidden">Folio {number} · </span>
              {folio}
            </p>
            <h1 className="headline mt-4 max-w-[22ch] text-[clamp(2.4rem,5vw,4.25rem)]">{title}</h1>
            {children && <div className="lede mt-6 max-w-2xl">{children}</div>}
          </div>
        </div>
        {motif && (
          <div className="lamp-art hidden justify-center lg:flex" aria-hidden="true">
            {motif}
          </div>
        )}
      </div>
      <div className="gilt-fillet mb-3 opacity-80" aria-hidden="true" />
    </section>
  );
}
