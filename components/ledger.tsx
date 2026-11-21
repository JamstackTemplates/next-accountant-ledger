import type { ReactNode } from 'react';
import { getAudience } from '../content/audiences';

/**
 * Section heading laid out like a ledger page: the eyebrow sits in the narrow margin column,
 * the heading and lede in the main column, and an optional link in the money column.
 */
export function SectionHead({
  eyebrow,
  title,
  children,
  action,
  as: Heading = 'h2',
  className = '',
}: {
  eyebrow: ReactNode;
  title: ReactNode;
  children?: ReactNode;
  action?: ReactNode;
  as?: 'h2' | 'h3';
  className?: string;
}) {
  return (
    <div className={`grid gap-x-10 gap-y-4 lg:grid-cols-[11rem_minmax(0,1fr)_auto] lg:items-end ${className}`}>
      <p className="eyebrow lg:self-start lg:pt-4">{eyebrow}</p>
      <div className="max-w-3xl">
        <Heading className="headline">{title}</Heading>
        {children && <div className="lede mt-4 max-w-2xl">{children}</div>}
      </div>
      {action && <div className="lg:pb-2">{action}</div>}
    </div>
  );
}

/** Arrow used by .entry-link. */
export function Arrow() {
  return (
    <span className="arrow" aria-hidden="true">
      →
    </span>
  );
}

export function AudienceChips({ ids, className = '' }: { ids: readonly string[]; className?: string }) {
  return (
    <ul className={`flex flex-wrap content-start items-start gap-1.5 self-start ${className}`} aria-label="Suits">
      {ids.map(id => (
        <li key={id} className="chip">
          {getAudience(id)?.name ?? id}
        </li>
      ))}
    </ul>
  );
}

/** Blue ruling that ends in the accountant's red double underline. */
export function LedgerRuleDivider({ className = '' }: { className?: string }) {
  return (
    <div className={`flex flex-col gap-[3px] ${className}`} aria-hidden="true">
      <div className="h-px bg-rule" />
      <div className="ml-auto w-40 sm:w-64 h-[4px] border-y border-margin" />
    </div>
  );
}
