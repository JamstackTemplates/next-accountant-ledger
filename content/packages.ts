import type { AudienceId } from './audiences';

export interface Package {
  id: string;
  name: string;
  forWhom: string;
  audienceIds: AudienceId[];
  pricePence: number;
  period: 'month';
  turnoverLimitPence: number | null;
  includes: string[];
  extras: string[];
  featured: boolean;
  available: boolean;
}

export interface OneOffFee {
  id: string;
  name: string;
  pricePence: number;
  from: boolean;
  unit?: string;
}

export const packages: readonly Package[] = [
  {
    id: 'sole-trader',
    name: 'Sole Trader',
    forWhom: 'Self-employed people and freelancers',
    audienceIds: ['sole-traders'],
    pricePence: 5500,
    period: 'month',
    turnoverLimitPence: 9000000,
    includes: ['self-assessment', 'mtd-income-tax', 'vat-returns'],
    extras: [
      'Bookkeeping software set-up',
      'Email questions answered within two working days',
    ],
    featured: false,
    available: true,
  },
  {
    id: 'landlord',
    name: 'Landlord',
    forWhom: 'Up to three let properties',
    audienceIds: ['landlords'],
    pricePence: 4000,
    period: 'month',
    turnoverLimitPence: null,
    includes: ['self-assessment', 'mtd-income-tax', 'property-cgt'],
    extras: ['Allowable-expenses review each year'],
    featured: false,
    available: true,
  },
  {
    id: 'limited-company',
    name: 'Limited Company',
    forWhom: 'Owner-managed companies, one or two directors',
    audienceIds: ['companies', 'directors'],
    pricePence: 16500,
    period: 'month',
    turnoverLimitPence: 25000000,
    includes: [
      'annual-accounts',
      'corporation-tax',
      'vat-returns',
      'payroll',
      'self-assessment',
    ],
    extras: [
      'Confirmation statement',
      'Payroll for up to two directors',
    ],
    featured: true,
    available: true,
  },
  {
    id: 'company-advisory',
    name: 'Company & Advisory',
    forWhom: 'Growing companies with staff',
    audienceIds: ['companies', 'directors', 'employers'],
    pricePence: 29500,
    period: 'month',
    turnoverLimitPence: 75000000,
    includes: [
      'annual-accounts',
      'corporation-tax',
      'vat-returns',
      'payroll',
      'self-assessment',
      'monthly-bookkeeping',
      'management-accounts',
      'cash-flow',
      'profit-extraction',
    ],
    extras: [
      'Payroll for up to ten employees',
      'Self-assessment for two directors',
    ],
    featured: false,
    available: true,
  },
] as const;

export const oneOffFees: readonly OneOffFee[] = [
  {
    id: 'personal-return',
    name: 'Single Self Assessment return',
    pricePence: 27500,
    from: false,
  },
  {
    id: 'property-cgt-report',
    name: 'UK property capital gains report',
    pricePence: 35000,
    from: false,
  },
  {
    id: 'company-formation',
    name: 'Company formation and set-up',
    pricePence: 15000,
    from: false,
  },
  {
    id: 'catch-up-month',
    name: 'Catch-up bookkeeping',
    pricePence: 12000,
    from: true,
    unit: 'per month of records',
  },
  {
    id: 'incorporation-review',
    name: 'Sole trader or company comparison',
    pricePence: 22500,
    from: false,
  },
] as const;

export function formatPounds(pence: number): string {
  const pounds = pence / 100;
  return Number.isInteger(pounds)
    ? `£${pounds.toLocaleString('en-GB')}`
    : `£${pounds.toLocaleString('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export function formatTurnoverLimit(pence: number | null): string {
  if (pence === null) return 'No turnover limit';
  return `Up to ${formatPounds(pence)} turnover`;
}
