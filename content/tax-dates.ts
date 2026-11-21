import type { AudienceId } from './audiences';

export type TaxDateKind = 'return' | 'payment' | 'milestone';

export interface TaxDate {
  id: string;
  date: string; // ISO YYYY-MM-DD
  title: string;
  detail: string;
  kind: TaxDateKind;
  audienceIds: AudienceId[];
  taxYear: string;
}

export interface YearEndRule {
  id: string;
  title: string;
  rule: string;
  audienceIds: AudienceId[];
}

export const taxDisclaimer =
  'General guidance for the UK. Your own dates can differ, so check with us or HMRC.';

export const taxDates: readonly TaxDate[] = [
  {
    id: 'paye-dec-2026',
    date: '2026-12-22',
    title: 'PAYE and NIC payment for month 8',
    detail: 'Electronic payment of PAYE and Class 1 National Insurance for month 8.',
    kind: 'payment',
    audienceIds: ['employers'],
    taxYear: '2026/27',
  },
  {
    id: 'sa-online-2026-27',
    date: '2027-01-31',
    title: 'Online Self Assessment return for 2025/26',
    detail: 'Midnight deadline to file your online return for the year ended 5 April 2026.',
    kind: 'return',
    audienceIds: ['sole-traders', 'landlords', 'directors'],
    taxYear: '2026/27',
  },
  {
    id: 'sa-balancing-2027',
    date: '2027-01-31',
    title: 'Balancing payment for 2025/26 and first payment on account for 2026/27',
    detail: 'Pay any remaining 2025/26 income tax plus your first payment towards 2026/27.',
    kind: 'payment',
    audienceIds: ['sole-traders', 'landlords', 'directors'],
    taxYear: '2026/27',
  },
  {
    id: 'mtd-q3-2026-27',
    date: '2027-02-07',
    title: 'MTD quarterly update (6 October to 5 January)',
    detail: 'Submit your third quarterly update of business income and expenses under Making Tax Digital.',
    kind: 'return',
    audienceIds: ['sole-traders', 'landlords'],
    taxYear: '2026/27',
  },
  {
    id: 'tax-year-end-2027',
    date: '2027-04-05',
    title: 'Last day of the 2026/27 tax year',
    detail: 'Final day to use your ISA allowance, make pension contributions, and gather year-end figures.',
    kind: 'milestone',
    audienceIds: ['sole-traders', 'landlords', 'directors', 'companies', 'employers'],
    taxYear: '2026/27',
  },
  {
    id: 'tax-year-start-2027',
    date: '2027-04-06',
    title: '2027/28 tax year begins',
    detail: 'New tax rates, allowances and threshold changes take effect across the UK.',
    kind: 'milestone',
    audienceIds: ['sole-traders', 'landlords', 'directors', 'companies', 'employers'],
    taxYear: '2027/28',
  },
  {
    id: 'mtd-q4-2026-27',
    date: '2027-05-07',
    title: 'MTD quarterly update (6 January to 5 April)',
    detail: 'Submit your fourth quarterly update to complete the 2026/27 records cycle.',
    kind: 'return',
    audienceIds: ['sole-traders', 'landlords'],
    taxYear: '2027/28',
  },
  {
    id: 'p60-2027',
    date: '2027-05-31',
    title: 'Give employees their P60s',
    detail: 'Provide each employee who was working for you on 5 April 2027 with their P60 certificate.',
    kind: 'milestone',
    audienceIds: ['employers'],
    taxYear: '2027/28',
  },
  {
    id: 'p11d-2027',
    date: '2027-07-06',
    title: 'P11D benefits returns due',
    detail: 'File P11D and P11D(b) forms for taxable expenses and benefits in kind provided to staff.',
    kind: 'return',
    audienceIds: ['employers'],
    taxYear: '2027/28',
  },
  {
    id: 'poa2-2027',
    date: '2027-07-31',
    title: 'Second payment on account for 2026/27',
    detail: 'Pay the second half of your advance income tax and Class 4 NICs for 2026/27.',
    kind: 'payment',
    audienceIds: ['sole-traders', 'landlords', 'directors'],
    taxYear: '2027/28',
  },
  {
    id: 'mtd-q1-2027-28',
    date: '2027-08-07',
    title: 'MTD quarterly update (6 April to 5 July)',
    detail: 'Submit your first quarterly update for the 2027/28 tax year.',
    kind: 'return',
    audienceIds: ['sole-traders', 'landlords'],
    taxYear: '2027/28',
  },
  {
    id: 'sa-register-2027',
    date: '2027-10-05',
    title: "Register for Self Assessment if you're newly self-employed",
    detail: 'Notify HMRC if you started trading or received untaxed rental income in 2026/27.',
    kind: 'milestone',
    audienceIds: ['sole-traders', 'landlords'],
    taxYear: '2027/28',
  },
  {
    id: 'sa-paper-2027',
    date: '2027-10-31',
    title: 'Paper Self Assessment return for 2026/27',
    detail: 'Deadline for paper filing; if filing online you have until 31 January 2028.',
    kind: 'return',
    audienceIds: ['sole-traders', 'landlords', 'directors'],
    taxYear: '2027/28',
  },
  {
    id: 'mtd-q2-2027-28',
    date: '2027-11-07',
    title: 'MTD quarterly update (6 July to 5 October)',
    detail: 'Submit your second quarterly update for the 2027/28 tax year.',
    kind: 'return',
    audienceIds: ['sole-traders', 'landlords'],
    taxYear: '2027/28',
  },
] as const;

export const yearEndRules: readonly YearEndRule[] = [
  {
    id: 'ct-payment',
    title: 'Corporation Tax payment',
    rule: '9 months and 1 day after the accounting period ends',
    audienceIds: ['companies'],
  },
  {
    id: 'accounts-filing',
    title: 'Company accounts to Companies House',
    rule: '9 months after year end for private companies',
    audienceIds: ['companies'],
  },
  {
    id: 'ct600-return',
    title: 'CT600 return',
    rule: '12 months after the period ends',
    audienceIds: ['companies'],
  },
  {
    id: 'vat-return',
    title: 'VAT return and payment',
    rule: '1 month and 7 days after the quarter ends',
    audienceIds: ['sole-traders', 'companies'],
  },
  {
    id: 'paye-monthly',
    title: 'PAYE monthly payment',
    rule: '22nd of each month when paid electronically',
    audienceIds: ['employers'],
  },
] as const;

export function getExpectedTaxYear(isoDate: string): string {
  const [yearStr, monthStr, dayStr] = isoDate.split('-');
  const y = Number(yearStr);
  const m = Number(monthStr);
  const d = Number(dayStr);
  const startYear = m < 4 || (m === 4 && d < 6) ? y - 1 : y;
  const endYearShort = String((startYear + 1) % 100).padStart(2, '0');
  return `${startYear}/${endYearShort}`;
}

export function getLondonYMD(date: Date): string {
  const formatter = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/London',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  });
  return formatter.format(date); // YYYY-MM-DD
}

export function calendarDaysBetween(fromDateStr: string, toDateStr: string): number {
  const [y1, m1, d1] = fromDateStr.split('-').map(Number);
  const [y2, m2, d2] = toDateStr.split('-').map(Number);
  const utc1 = Date.UTC(y1, m1 - 1, d1);
  const utc2 = Date.UTC(y2, m2 - 1, d2);
  return Math.round((utc2 - utc1) / (24 * 60 * 60 * 1000));
}

export interface NextTaxDateInfo {
  date: TaxDate;
  daysRemaining: number;
  relativeLabel: string;
}

export function findNextTaxDate(
  dates: readonly TaxDate[],
  now = new Date(),
  audienceFilter?: string,
): NextTaxDateInfo | null {
  const londonToday = getLondonYMD(now);
  const filtered = audienceFilter && audienceFilter !== 'all'
    ? dates.filter(d => (d.audienceIds as readonly string[]).includes(audienceFilter))
    : dates;

  for (const item of filtered) {
    if (item.date >= londonToday) {
      const days = calendarDaysBetween(londonToday, item.date);
      let relativeLabel = '';
      if (days === 0) {
        relativeLabel = 'today';
      } else if (days === 1) {
        relativeLabel = 'tomorrow';
      } else {
        relativeLabel = `in ${days} days`;
      }
      return {
        date: item,
        daysRemaining: days,
        relativeLabel,
      };
    }
  }
  return null;
}

export function formatTaxDateDisplay(isoDate: string): { day: string; month: string; year: string; full: string } {
  const [y, m, d] = isoDate.split('-');
  const monthNames = [
    'JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN',
    'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC',
  ];
  const monthName = monthNames[Number(m) - 1] ?? '';
  return {
    day: d,
    month: monthName,
    year: y,
    full: `${d} ${monthName} ${y}`,
  };
}
