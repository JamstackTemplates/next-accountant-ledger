"use client";

import { useEffect, useState } from 'react';
import { openingLabel, type OpeningHours } from '../lib/hours';
import { site } from '../lib/site';

export function OpenBadge({
  hours,
  className = '',
}: {
  hours: readonly OpeningHours[];
  className?: string;
}) {
  const [mounted, setMounted] = useState(false);
  const [label, setLabel] = useState('See opening hours');

  useEffect(() => {
    setMounted(true);
    const update = () => setLabel(openingLabel(hours, site.timeZone));
    update();
    const timer = setInterval(update, 60_000);
    return () => clearInterval(timer);
  }, [hours]);

  if (!mounted) {
    return (
      <span className={`inline-flex items-center gap-1.5 font-mono text-xs text-[var(--muted)] ${className}`}>
        <span>See opening hours</span>
      </span>
    );
  }

  const isOpen = label.startsWith('Open now');

  return (
    <span
      className={`inline-flex items-center gap-1.5 font-mono text-xs ${
        isOpen ? 'text-[var(--primary-ink)] font-medium' : 'text-[var(--muted)]'
      } ${className}`}
    >
      <span
        className={`inline-block w-2 h-2 rounded-full ${
          isOpen ? 'bg-[var(--primary)] animate-pulse' : 'bg-[var(--line)]'
        }`}
        aria-hidden="true"
      />
      <span>{label}</span>
    </span>
  );
}
