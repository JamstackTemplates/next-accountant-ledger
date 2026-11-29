import type { ReactNode } from 'react';

export function OfficeAddress({ children }: { children: ReactNode }) {
  return <address className="not-italic leading-relaxed">{children}</address>;
}

export function AddressLine({ children }: { children: ReactNode }) {
  return <span className="block">{children}</span>;
}

export function AddressNote({ children }: { children: ReactNode }) {
  return <span className="mt-2 block text-sm text-primary-ink">{children}</span>;
}

export function BusinessHours({ children }: { children: ReactNode }) {
  return <dl className="tabular mt-2 space-y-1 text-sm">{children}</dl>;
}

export function HoursRow({ days, children }: { days: string; children: ReactNode }) {
  return (
    <div className="flex justify-between gap-4">
      <dt>{days}</dt>
      <dd className="whitespace-nowrap">{children}</dd>
    </div>
  );
}
