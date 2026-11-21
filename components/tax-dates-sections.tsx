import type { ReactNode } from 'react';
import { yearEndRules } from '../content/tax-dates';
import { AudienceChips } from './ledger';

/** Rule-based deadlines as index cards on the blotter, in a two-column offset stack. */
export function YearEndRules({ children }: { children: ReactNode }) {
  return (
    <section aria-label="Dates that depend on your year end" className="blotter py-20 sm:py-28">
      <div className="wrap">
        {children}
        <ul className="mt-14 grid gap-8 md:grid-cols-2 md:gap-x-10 md:gap-y-6">
          {yearEndRules.map((rule, i) => (
            <li
              key={rule.id}
              className={`sheet relative px-6 pb-6 pt-4 shadow-[0_18px_30px_-18px_rgba(0,0,0,.7)] transition-transform duration-200 hover:rotate-0 ${
                i % 2 ? 'md:translate-y-10 md:rotate-[0.8deg]' : 'md:-rotate-[0.6deg]'
              }`}
            >
              {/* Index card: red header rule, blue ruling below */}
              <div className="flex items-baseline justify-between gap-3 border-b-2 border-margin pb-2">
                <span className="tabular text-xs text-margin">Card {String(i + 1).padStart(2, '0')}</span>
                <AudienceChips ids={rule.audienceIds} />
              </div>
              <h3 className="mt-4 font-serif text-2xl">{rule.title}</h3>
              <p className="tabular mt-3 border-b border-rule pb-1 text-lg font-medium text-primary-ink">{rule.rule}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
