import type { ReactNode } from 'react';

function Partner({ focus, children }: { focus: string; children: ReactNode }) {
  return (
    <li>
      <span className="block font-serif text-xl text-[#1e1706] [text-shadow:0_1px_0_rgba(255,236,180,.55)]">{children}</span>
      <span className="block text-sm font-semibold text-[#4d3a10]">{focus}</span>
    </li>
  );
}

/** Engraved brass door plate for the partners. Text is real text, so it reads and translates. */
export function BrassNameplate({ className = '' }: { className?: string }) {
  const screw = 'absolute size-3.5 rounded-full border border-[#6b521b] bg-[#d8b25a] shadow-[inset_0_1px_0_rgba(255,255,255,.5)] after:absolute after:inset-x-[2px] after:top-1/2 after:h-px after:bg-[#5a4416]';
  return (
    <div
      className={`relative rounded-[3px] bg-[#c79c3e] p-3 text-[#2b2108] shadow-[0_1px_0_#f3dc9c_inset,0_-2px_0_#8a6a22_inset,0_24px_40px_-18px_rgba(0,0,0,.65)] ${className}`}
    >
      <span className={`${screw} left-3 top-3 after:rotate-45`} aria-hidden="true" />
      <span className={`${screw} right-3 top-3 after:-rotate-12`} aria-hidden="true" />
      <span className={`${screw} left-3 bottom-3 after:rotate-12`} aria-hidden="true" />
      <span className={`${screw} right-3 bottom-3 after:-rotate-45`} aria-hidden="true" />
      <div className="border border-[#7a5c1c] px-8 py-8 text-center outline outline-1 outline-offset-[-6px] outline-[#e7c97c]/60 sm:px-12">
        <p className="font-mono text-[0.6875rem] uppercase tracking-[0.3em] text-[#4d3a10]">
          Second floor · Est. 2009
        </p>
        <p className="mt-3 font-serif text-3xl leading-tight text-[#1e1706] [text-shadow:0_1px_0_rgba(255,236,180,.55)] sm:text-4xl">
          Ledger &amp; Lamp
        </p>
        <p className="mt-1 font-mono text-[0.6875rem] uppercase tracking-[0.3em] text-[#4d3a10]">
          Accountants &amp; tax advisers
        </p>
        <div className="mx-auto my-5 h-[4px] w-24 border-y border-[#7a5c1c]" aria-hidden="true" />
        <ul className="grid gap-4 sm:grid-cols-2">
          <Partner focus="Tax &amp; Compliance">Ruth Calloway</Partner>
          <Partner focus="Business Advisory &amp; Systems">Owen Pryce</Partner>
        </ul>
      </div>
    </div>
  );
}
