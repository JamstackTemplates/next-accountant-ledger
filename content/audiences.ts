export interface Audience {
  id: string;
  name: string;
  description: string;
}

export const audiences: readonly Audience[] = [
  { id: 'sole-traders', name: 'Sole traders', description: 'Self-employed individuals and freelancers' },
  { id: 'landlords', name: 'Landlords', description: 'Residential and commercial property owners' },
  { id: 'companies', name: 'Limited companies', description: 'Owner-managed small companies' },
  { id: 'directors', name: 'Company directors', description: 'Directors planning salary and dividend tax' },
  { id: 'employers', name: 'Employers', description: 'Businesses running payroll for staff' },
] as const;

export type AudienceId = (typeof audiences)[number]['id'];

export function getAudience(id: string): Audience | undefined {
  return audiences.find(a => a.id === id);
}
