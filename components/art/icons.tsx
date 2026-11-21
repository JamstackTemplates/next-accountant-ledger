import type { SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement> & {
  size?: number;
  className?: string;
};

export function IconTax({ size = 24, className = '', ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      {...props}
    >
      {/* Window envelope */}
      <rect x="2" y="4" width="20" height="16" rx="2" fill="currentColor" fillOpacity="0.06" />
      <path d="M2 6l10 7 10-7" />
      {/* Envelope window */}
      <rect x="5" y="11" width="8" height="5" rx="0.5" strokeDasharray="1.5 1.5" />
      {/* Wax seal */}
      <circle cx="17" cy="14" r="2.5" fill="var(--margin)" stroke="var(--margin)" />
    </svg>
  );
}

export function IconBookkeeping({ size = 24, className = '', ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      {...props}
    >
      {/* Bound ledger book */}
      <rect x="4" y="3" width="16" height="18" rx="1.5" fill="currentColor" fillOpacity="0.06" />
      <line x1="8" y1="3" x2="8" y2="21" strokeWidth="2" />
      <line x1="11" y1="7" x2="17" y2="7" />
      <line x1="11" y1="11" x2="17" y2="11" />
      <line x1="11" y1="15" x2="15" y2="15" />
      {/* Ribbon marker hanging down */}
      <path d="M14 3v10l2-1.5 2 1.5V3" fill="var(--margin)" stroke="var(--margin)" />
    </svg>
  );
}

export function IconAdvisory({ size = 24, className = '', ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      {...props}
    >
      {/* Banker's lamp shade */}
      <path d="M5 10c0-4 14-4 14 0l-2 3H7l-2-3z" fill="var(--primary)" stroke="currentColor" />
      {/* Brass arm & base */}
      <path d="M12 6V3M9 3h6" />
      <path d="M12 13v7M8 20h8" />
      {/* Pull chain */}
      <path d="M15 13v4" stroke="var(--gilt)" strokeDasharray="1 1.5" />
      <circle cx="15" cy="18" r="0.8" fill="var(--gilt)" />
    </svg>
  );
}

export function IconPayroll({ size = 24, className = '', ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      {...props}
    >
      {/* Payslip with perforated bottom */}
      <path d="M4 3h16v14l-2 1.5-2-1.5-2 1.5-2-1.5-2 1.5-2-1.5-2 1.5-2-1.5V3z" fill="currentColor" fillOpacity="0.06" />
      <line x1="7" y1="7" x2="13" y2="7" />
      <line x1="7" y1="11" x2="17" y2="11" />
      <circle cx="16" cy="7" r="1.5" fill="var(--gilt)" />
    </svg>
  );
}

export function IconVat({ size = 24, className = '', ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      {...props}
    >
      {/* Rubber stamp reading % */}
      <rect x="3" y="3" width="18" height="18" rx="3" strokeDasharray="2 2" />
      <circle cx="8.5" cy="8.5" r="1.5" fill="currentColor" />
      <line x1="16" y1="8" x2="8" y2="16" strokeWidth="2" stroke="var(--primary-ink)" />
      <circle cx="15.5" cy="15.5" r="1.5" fill="currentColor" />
    </svg>
  );
}

export function IconCalendar({ size = 24, className = '', ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      {...props}
    >
      {/* Desk calendar page */}
      <rect x="3" y="4" width="18" height="17" rx="2" fill="currentColor" fillOpacity="0.06" />
      <line x1="3" y1="9" x2="21" y2="9" />
      <line x1="8" y1="2" x2="8" y2="5" stroke="var(--gilt)" strokeWidth="2" />
      <line x1="16" y1="2" x2="16" y2="5" stroke="var(--gilt)" strokeWidth="2" />
      <circle cx="8" cy="13" r="1" fill="currentColor" />
      <circle cx="12" cy="13" r="1" fill="currentColor" />
      <circle cx="16" cy="13" r="1" fill="currentColor" />
      <circle cx="8" cy="17" r="1" fill="currentColor" />
      <circle cx="12" cy="17" r="1" fill="var(--margin)" />
    </svg>
  );
}

export function IconTick({ size = 18, className = '', ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 18 18"
      fill="none"
      stroke="var(--primary)"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      {...props}
    >
      {/* Accountant's sharp green tick */}
      <path d="M3.5 9.5l3.5 4 8-9" />
    </svg>
  );
}

export function IconClock({ size = 20, className = '', ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <circle cx="10" cy="10" r="7.5" />
      <polyline points="10 5.5 10 10 13 11.5" />
    </svg>
  );
}

export function IconMapPin({ size = 20, className = '', ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <path d="M10 2.5a5.5 5.5 0 0 0-5.5 5.5c0 4.2 5.5 9.5 5.5 9.5s5.5-5.3 5.5-9.5a5.5 5.5 0 0 0-5.5-5.5z" />
      <circle cx="10" cy="8" r="2" />
    </svg>
  );
}

export function IconMenu({ size = 24, className = '', ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <line x1="4" y1="6" x2="20" y2="6" />
      <line x1="4" y1="12" x2="20" y2="12" />
      <line x1="4" y1="18" x2="20" y2="18" />
    </svg>
  );
}

export function IconClose({ size = 24, className = '', ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <line x1="6" y1="6" x2="18" y2="18" />
      <line x1="6" y1="18" x2="18" y2="6" />
    </svg>
  );
}

export function getServiceIcon(name: string, props: IconProps = {}) {
  switch (name) {
    case 'tax':
      return <IconTax {...props} />;
    case 'bookkeeping':
      return <IconBookkeeping {...props} />;
    case 'advisory':
      return <IconAdvisory {...props} />;
    case 'payroll':
      return <IconPayroll {...props} />;
    case 'vat':
      return <IconVat {...props} />;
    default:
      return <IconBookkeeping {...props} />;
  }
}
