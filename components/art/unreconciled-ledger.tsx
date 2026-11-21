import { BankersLamp } from './bankers-lamp';

/** 404 art: a ledger page whose total is struck through in red, and the lamp tipped askew. */
export function UnreconciledLedger({ className = '' }: { className?: string }) {
  const rows: [string, string][] = [
    ['Brought forward', '1,240.00'],
    ['Folio 01 · Home', '165.00'],
    ['Folio 04 · Tax dates', '55.00'],
    ['Folio ?? · This page', '—'],
  ];
  return (
    <div className={`relative ${className}`} role="img" aria-label="A ledger page whose total doesn't balance: the figure is struck through in red ink, with 'c/f ?' pencilled beside it, and the banker's lamp knocked askew.">
      <div className="pointer-events-none absolute -right-4 -top-36 z-10 w-36 rotate-[16deg] sm:-right-14 sm:w-44" aria-hidden="true">
        <BankersLamp size={176} showGlow />
      </div>
      <div className="sheet ruled margin-rule grain px-6 pb-8 pt-6 shadow-2xl [--margin-x:2.5rem] [--ruling:2.25rem] sm:px-10 lg:-rotate-1" aria-hidden="true">
        <p className="pl-8 font-serif text-xl">Unreconciled</p>
        <ul className="mt-3 pl-8">
          {rows.map(([label, figure]) => (
            <li key={label} className="flex h-9 items-end justify-between gap-6 pb-1 text-[0.9375rem]">
              <span>{label}</span>
              <span className="tabular">{figure}</span>
            </li>
          ))}
        </ul>
        <div className="mt-2 flex items-end justify-between gap-6 pl-8">
          <span className="font-serif text-lg">Total</span>
          <span className="relative">
            <span className="tabular total-rule inline-block px-1 text-xl font-medium">1,460.00</span>
            <span className="absolute inset-x-[-6px] top-1/2 h-[2px] -rotate-6 bg-margin" />
            <span className="absolute -left-16 top-1 rotate-[-8deg] font-mono text-sm text-margin">c/f ?</span>
          </span>
        </div>
      </div>
    </div>
  );
}
