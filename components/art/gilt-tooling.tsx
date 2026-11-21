import type { SVGProps, ReactNode } from 'react';

export function GiltFleuron({ size = 20, className = '', ...props }: SVGProps<SVGSVGElement> & { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="var(--gilt)"
      strokeWidth="1.2"
      className={className}
      aria-hidden="true"
      {...props}
    >
      {/* Victorian corner bookbinder's fleuron */}
      <circle cx="12" cy="12" r="3" fill="var(--gilt)" fillOpacity="0.4" />
      <path d="M12 2 C12 7, 7 12, 2 12 C7 12, 12 17, 12 22 C12 17, 17 12, 22 12 C17 12, 12 7, 12 2 Z" />
      <circle cx="6" cy="6" r="1.2" fill="var(--gilt)" />
      <circle cx="18" cy="6" r="1.2" fill="var(--gilt)" />
      <circle cx="6" cy="18" r="1.2" fill="var(--gilt)" />
      <circle cx="18" cy="18" r="1.2" fill="var(--gilt)" />
    </svg>
  );
}

export function GiltFrame({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`relative p-5 sm:p-7 border border-[var(--gilt)] outline outline-1 outline-[var(--gilt)] outline-offset-4 ${className}`}>
      {/* Corner corner ornaments */}
      <div className="absolute -top-3 -left-3 text-[var(--gilt)]">
        <GiltFleuron size={18} />
      </div>
      <div className="absolute -top-3 -right-3 text-[var(--gilt)]">
        <GiltFleuron size={18} />
      </div>
      <div className="absolute -bottom-3 -left-3 text-[var(--gilt)]">
        <GiltFleuron size={18} />
      </div>
      <div className="absolute -bottom-3 -right-3 text-[var(--gilt)]">
        <GiltFleuron size={18} />
      </div>
      {children}
    </div>
  );
}
