import type { AudienceId } from './audiences';

export type ServiceIcon = 'tax' | 'bookkeeping' | 'advisory' | 'payroll' | 'vat';

export interface ServiceLine {
  id: string;
  name: string;
  summary: string;
  icon: ServiceIcon;
}

export interface Service {
  id: string;
  lineId: string;
  name: string;
  description: string;
  suitsAudiences: AudienceId[];
}

export const serviceLines: readonly ServiceLine[] = [
  {
    id: 'tax',
    name: 'Tax',
    summary: "Returns prepared, checked and filed, with the bill explained before it's due.",
    icon: 'tax',
  },
  {
    id: 'bookkeeping',
    name: 'Bookkeeping',
    summary: 'Tidy, reconciled records every month, kept in cloud bookkeeping software you can see.',
    icon: 'bookkeeping',
  },
  {
    id: 'advisory',
    name: 'Advisory',
    summary: "A partner across the table when you're deciding what to do next.",
    icon: 'advisory',
  },
] as const;

export const services: readonly Service[] = [
  {
    id: 'self-assessment',
    lineId: 'tax',
    name: 'Self Assessment returns',
    description: 'Personal tax returns for the self-employed, landlords, company directors and higher earners.',
    suitsAudiences: ['sole-traders', 'landlords', 'directors'],
  },
  {
    id: 'mtd-income-tax',
    lineId: 'tax',
    name: 'Making Tax Digital for Income Tax',
    description: 'Quarterly updates and the final declaration for sole traders and landlords inside MTD.',
    suitsAudiences: ['sole-traders', 'landlords'],
  },
  {
    id: 'corporation-tax',
    lineId: 'tax',
    name: 'Corporation Tax',
    description: 'CT600 returns, tax computations and payment reminders for limited companies.',
    suitsAudiences: ['companies'],
  },
  {
    id: 'vat-returns',
    lineId: 'tax',
    name: 'VAT returns',
    description: 'Registration, scheme choice and quarterly returns filed through MTD-compatible software.',
    suitsAudiences: ['sole-traders', 'companies'],
  },
  {
    id: 'property-cgt',
    lineId: 'tax',
    name: 'Capital gains on property',
    description: '60-day UK property reports and gains calculations when you sell.',
    suitsAudiences: ['landlords'],
  },
  {
    id: 'monthly-bookkeeping',
    lineId: 'bookkeeping',
    name: 'Monthly bookkeeping',
    description: 'Bank feeds reconciled, receipts matched and queries sent in one monthly list.',
    suitsAudiences: ['sole-traders', 'companies'],
  },
  {
    id: 'payroll',
    lineId: 'bookkeeping',
    name: 'Payroll and pensions',
    description: 'Payslips, RTI submissions, auto-enrolment and P60s.',
    suitsAudiences: ['employers'],
  },
  {
    id: 'catch-up',
    lineId: 'bookkeeping',
    name: 'Catch-up records',
    description: 'Untangling a year (or three) of shoebox receipts into finished accounts.',
    suitsAudiences: ['sole-traders', 'landlords', 'companies'],
  },
  {
    id: 'annual-accounts',
    lineId: 'bookkeeping',
    name: 'Annual accounts',
    description: 'Year-end accounts filed at Companies House, with the figures explained in person.',
    suitsAudiences: ['companies'],
  },
  {
    id: 'cash-flow',
    lineId: 'advisory',
    name: 'Cash-flow forecasts',
    description: 'A rolling 13-week forecast so the VAT bill and payroll never arrive as a shock.',
    suitsAudiences: ['companies', 'sole-traders'],
  },
  {
    id: 'incorporation',
    lineId: 'advisory',
    name: 'Sole trader or company?',
    description: 'A worked comparison of take-home pay before you incorporate, and the setup if you do.',
    suitsAudiences: ['sole-traders'],
  },
  {
    id: 'management-accounts',
    lineId: 'advisory',
    name: 'Quarterly reviews',
    description: 'Management accounts and a meeting with a partner every quarter.',
    suitsAudiences: ['companies', 'directors'],
  },
  {
    id: 'profit-extraction',
    lineId: 'advisory',
    name: 'Salary and dividends',
    description: "Planning directors' pay for the year ahead.",
    suitsAudiences: ['directors'],
  },
] as const;

export function getService(id: string): Service | undefined {
  return services.find(s => s.id === id);
}

export function getServiceLine(id: string): ServiceLine | undefined {
  return serviceLines.find(sl => sl.id === id);
}
