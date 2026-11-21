import type { ReactNode } from 'react';
import { SiteLink } from './site-link';
import { LetterTray } from './art/letter-tray';
import { BrassNameplate } from './art/brass-nameplate';
import { IconTick, getServiceIcon } from './art/icons';
import { OpenBadge } from './open-badge';
import { FeeNote } from './fee-note';
import { Arrow } from './ledger';
import { business } from '../content/business';
import { serviceLines, services } from '../content/services';
import { packages } from '../content/packages';
import { asset } from '../lib/paths';

/* ------------------------------------------------------------------ */
/* 1. Hero: a ruled ledger page beside the lamp-lit desk                */
/* ------------------------------------------------------------------ */

function HeroSection({ children }: { children: ReactNode }) {
  return (
    <section className="relative grid overflow-hidden border-b border-line bg-surface lg:min-h-[min(calc(100svh-4.75rem),56rem)] lg:grid-cols-[minmax(0,1.12fr)_minmax(0,1fr)]">
      {children}
    </section>
  );
}

function HeroCopy({ children }: { children: ReactNode }) {
  return (
    <div className="ruled margin-rule grain relative order-2 flex flex-col justify-center px-5 pb-14 pt-8 [--margin-x:1.25rem] [--ruling:2.25rem] sm:px-10 sm:[--margin-x:2.5rem] lg:order-1 lg:py-20 lg:pl-[max(4.5rem,calc((100vw-76rem)/2+4rem))] lg:pr-14 lg:[--margin-x:max(2rem,calc((100vw-76rem)/2+1.5rem))]">
      <div className="relative pl-6 sm:pl-8 lg:pl-0">{children}</div>
    </div>
  );
}

function HeroEyebrow({ children }: { children: ReactNode }) {
  return <p className="eyebrow mb-6 lg:mb-8">{children}</p>;
}

function HeroHeading({ children }: { children: ReactNode }) {
  return <h1 className="display text-ink">{children}</h1>;
}

function HeroIntroduction({ children }: { children: ReactNode }) {
  return <p className="lede mt-6 max-w-[34rem] lg:mt-8">{children}</p>;
}

function HeroActions({ children }: { children: ReactNode }) {
  return <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-5 lg:mt-10">{children}</div>;
}

/** Small facts set as a ledger foot line. */
function HeroFacts({ children }: { children: ReactNode }) {
  return (
    <dl className="mt-12 hidden max-w-[34rem] grid-cols-3 border-t border-ink/70 pt-3 sm:grid lg:mt-16">
      {children}
    </dl>
  );
}

function HeroFact({ label, children }: { label: ReactNode; children: ReactNode }) {
  return (
    <div>
      <dt className="font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-muted">{label}</dt>
      <dd className="tabular mt-1 text-lg text-ink">{children}</dd>
    </div>
  );
}

function HeroArtwork() {
  return (
    <div className="relative order-1 h-[68vw] max-h-[28rem] overflow-hidden bg-[var(--scene-wall)] [container-type:size] lg:order-2 lg:h-auto lg:max-h-none print:hidden">
      <div className="hero-photo">
        <img
          src={asset('/accounting-hero.webp')}
          alt="A green banker’s lamp illuminates an open ledger on a walnut desk with York Minster visible through the window."
          width={1792}
          height={2400}
          fetchPriority="high"
          className="block h-full w-full"
        />
      </div>
      {/* Thin gilt fillet where the page meets the room */}
      <div className="absolute inset-y-0 left-0 hidden w-[6px] border-x border-[#c79c3e]/70 lg:block" aria-hidden="true" />
    </div>
  );
}

export const Hero = Object.assign(HeroSection, {
  Copy: HeroCopy,
  Eyebrow: HeroEyebrow,
  Heading: HeroHeading,
  Introduction: HeroIntroduction,
  Actions: HeroActions,
  Facts: HeroFacts,
  Fact: HeroFact,
  Artwork: HeroArtwork,
});

/* ------------------------------------------------------------------ */
/* 3. Services: three money-style ledger columns on one ruled page      */
/* ------------------------------------------------------------------ */

function ServicesLedgerSection({ children }: { children: ReactNode }) {
  return (
    <section className="grain bg-surface py-20 sm:py-28">
      <div className="wrap">{children}</div>
    </section>
  );
}

function ServicesLedgerColumns() {
  return (
    <div className="mt-14 grid border-t-2 border-ink lg:mt-16 lg:grid-cols-3">
      {serviceLines.map((line, index) => {
        const entries = services.filter(s => s.lineId === line.id);
        return (
          <div
            key={line.id}
            className={`flex flex-col pt-8 pb-10 lg:px-8 lg:pb-4 ${index > 0 ? 'border-t border-rule lg:border-t-0 lg:border-l-[4px] lg:border-double lg:border-l-margin/60' : 'lg:pl-0'} ${index === 2 ? 'lg:pr-0' : ''}`}
          >
            <div className="flex items-center justify-between gap-4">
              <h3 className="font-serif text-[2rem] leading-none">{line.name}</h3>
              <span className="text-primary-ink">{getServiceIcon(line.icon, { size: 40 })}</span>
            </div>
            <p className="mt-4 min-h-[3.25rem] text-muted">{line.summary}</p>
            <ul className="mt-6 border-t border-ink/70">
              {entries.map((s, i) => (
                <li key={s.id} className="flex items-baseline gap-3 border-b border-rule py-3">
                  <span className="tabular w-6 shrink-0 text-xs text-muted">{String(i + 1).padStart(2, '0')}</span>
                  <span className="flex-1 font-semibold leading-snug">{s.name}</span>
                  <IconTick size={16} className="shrink-0 translate-y-0.5" />
                </li>
              ))}
            </ul>
            <SiteLink href={`/services/#${line.id}`} className="entry-link mt-6 self-start">
              {line.name} in detail <Arrow />
            </SiteLink>
          </div>
        );
      })}
    </div>
  );
}

export const ServicesLedger = Object.assign(ServicesLedgerSection, {
  Columns: ServicesLedgerColumns,
});

/* ------------------------------------------------------------------ */
/* 4. Fixed fees: four fee notes on the green leather blotter           */
/* ------------------------------------------------------------------ */

function FeesBlotterSection({ children }: { children: ReactNode }) {
  return (
    <section className="blotter relative overflow-hidden py-20 sm:py-28">
      <div className="wrap relative">{children}</div>
    </section>
  );
}

function FeesBlotterNotes() {
  const tilt = ['lg:-rotate-2 lg:translate-y-4', 'lg:rotate-[1.5deg] lg:translate-y-8', 'lg:-translate-y-2', 'lg:-rotate-1 lg:translate-y-6'];
  return (
    <div className="mt-20 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:mt-24 lg:grid-cols-4 lg:gap-x-0">
      {packages.map((pkg, i) => (
        <FeeNote
          key={pkg.id}
          pkg={pkg}
          className={`${pkg.featured ? 'lg:z-[5] lg:scale-[1.04]' : tilt[i % tilt.length]} lg:mx-[-0.35rem]`}
        />
      ))}
    </div>
  );
}

export const FeesBlotter = Object.assign(FeesBlotterSection, {
  Notes: FeesBlotterNotes,
});

/* ------------------------------------------------------------------ */
/* 5. How it works: one ledger line, brought forward to filed           */
/* ------------------------------------------------------------------ */

function HowItWorksSection({ children }: { children: ReactNode }) {
  return (
    <section className="ruled bg-bg py-20 [--ruling:2.5rem] sm:py-28">
      <div className="wrap">{children}</div>
    </section>
  );
}

function HowItWorksSteps({ children }: { children: ReactNode }) {
  return <ol className="relative mt-14 grid gap-12 lg:mt-20 lg:grid-cols-3 lg:gap-0">{children}</ol>;
}

function HowItWorksStep({ number, title, children }: { number: string; title: ReactNode; children: ReactNode }) {
  return (
    <li className="relative grid grid-cols-[4.5rem_1fr] gap-x-5 lg:block lg:pr-10">
      {/* Dotted leader: down the margin on mobile, across the line on desktop */}
      <span className="absolute left-[2.1rem] top-20 bottom-[-3rem] border-l-2 border-dotted border-muted/50 lg:hidden [li:last-child>&]:hidden" aria-hidden="true" />
      <span className="tabular block text-6xl font-medium leading-none text-primary-ink lg:text-[6.5rem]">{number}</span>
      <div className="lg:mt-6">
        <div className="hidden items-center gap-3 lg:flex" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-margin" />
          <span className="h-0 flex-1 border-t-2 border-dotted border-muted/50 [li:last-child_&]:border-transparent" />
        </div>
        <h3 className="font-serif text-2xl lg:mt-6 lg:text-[1.75rem]">{title}</h3>
        <p className="mt-3 max-w-xs text-muted">{children}</p>
      </div>
    </li>
  );
}

export const HowItWorks = Object.assign(HowItWorksSection, {
  Steps: HowItWorksSteps,
  Step: HowItWorksStep,
});

/* ------------------------------------------------------------------ */
/* 6. The practice: story with margin figures, and the brass plate      */
/* ------------------------------------------------------------------ */

function ThePracticeSection({ children }: { children: ReactNode }) {
  return (
    <section className="cloth relative overflow-hidden py-20 sm:py-28">
      <div className="lamp-pool absolute -right-40 -top-40 size-[44rem] opacity-60" aria-hidden="true" />
      <div className="wrap relative grid gap-16 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-20">{children}</div>
    </section>
  );
}

function ThePracticeStory({ eyebrow, title, children }: { eyebrow: ReactNode; title: ReactNode; children: ReactNode }) {
  return (
    <div>
      <p className="eyebrow text-gilt">{eyebrow}</p>
      <h2 className="headline mt-4">{title}</h2>
      <div className="mt-8 space-y-5 text-lg leading-relaxed text-muted">{children}</div>
    </div>
  );
}

function ThePracticeFigures({ children }: { children: ReactNode }) {
  return <dl className="mt-12 grid grid-cols-3 border-t border-gilt/60 pt-6">{children}</dl>;
}

function ThePracticeFigure({ value, children }: { value: ReactNode; children: ReactNode }) {
  return (
    <div className="flex flex-col-reverse justify-end pr-3">
      <dt className="mt-2 text-sm text-muted">{children}</dt>
      <dd className="tabular text-3xl font-medium text-gilt sm:text-5xl">{value}</dd>
    </div>
  );
}

function ThePracticeDoor() {
  return (
    <div className="flex flex-col gap-8 lg:pt-6">
      <BrassNameplate className="lg:-rotate-1" />
      <div className="grid gap-6 border-t border-gilt/50 pt-6 sm:grid-cols-[1fr_auto] sm:items-end">
        <address className="not-italic">
          <span className="block font-serif text-xl">{business.address.streetAddress}</span>
          <span className="block text-muted">
            {business.address.addressLocality} <span className="tabular">{business.address.postalCode}</span>
          </span>
          <span className="mt-2 block text-sm text-gilt">{business.address.landmark}</span>
        </address>
        <div className="flex flex-col gap-3 sm:items-end">
          <OpenBadge hours={business.hours} />
          <SiteLink href="/contact/" className="entry-link">
            Directions and map <Arrow />
          </SiteLink>
        </div>
      </div>
    </div>
  );
}

export const ThePractice = Object.assign(ThePracticeSection, {
  Story: ThePracticeStory,
  Figures: ThePracticeFigures,
  Figure: ThePracticeFigure,
  Door: ThePracticeDoor,
});

/* ------------------------------------------------------------------ */
/* 7. Closing: the letter tray and a note of your figures               */
/* ------------------------------------------------------------------ */

function ClosingNoteSection({ children }: { children: ReactNode }) {
  return (
    <section className="grain relative overflow-hidden bg-bg py-20 sm:py-24">
      <div className="wrap grid items-center gap-10 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:gap-16">
        <div className="relative mx-auto w-full max-w-sm md:max-w-none">
          <div className="lamp-pool absolute inset-[-10%]" aria-hidden="true" />
          <LetterTray className="relative w-full" />
        </div>
        <div>{children}</div>
      </div>
    </section>
  );
}

export const ClosingNote = Object.assign(ClosingNoteSection, {});
