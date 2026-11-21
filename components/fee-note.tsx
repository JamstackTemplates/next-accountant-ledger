import { SiteLink } from './site-link';
import { IconTick } from './art/icons';
import { formatPounds, formatTurnoverLimit, type Package } from '../content/packages';
import { getService } from '../content/services';

/**
 * A printed fee note torn from a pad: perforated top, the monthly price in large figures with the
 * accountant's double underline, and the package details below. Unavailable packages are stamped.
 */
export function FeeNote({
  pkg,
  detailed = false,
  className = '',
}: {
  pkg: Package;
  /** Show every included service, not just the extras. */
  detailed?: boolean;
  className?: string;
}) {
  const headingId = `fee-${pkg.id}`;
  return (
    <article
      aria-labelledby={headingId}
      className={`fee-note sheet flex flex-col px-6 pb-6 pt-8 ${pkg.available ? '' : 'saturate-50'} ${className}`}
    >
      {pkg.featured && (
        <p className="absolute -top-8 left-6 rounded-t-[3px] bg-[#c79c3e] px-3 py-1.5 font-mono text-[0.6875rem] font-medium uppercase tracking-[0.16em] text-[#1e1706]">
          Most chosen
        </p>
      )}
      <h3 id={headingId} className="font-serif text-2xl leading-tight">
        {pkg.name}
      </h3>
      <p className="mt-1 min-h-[3rem] text-[0.9375rem] leading-snug text-muted">{pkg.forWhom}</p>

      <p className="mt-5 flex items-baseline gap-2">
        <span className="tabular double-under text-5xl font-medium tracking-tight text-ink">
          {formatPounds(pkg.pricePence)}
        </span>
        <span className="font-mono text-xs text-muted">+VAT / month</span>
      </p>
      <p className="mt-3 font-mono text-xs text-muted">{formatTurnoverLimit(pkg.turnoverLimitPence)}</p>

      <div className="mt-5 border-t border-dashed border-line pt-4 text-[0.9375rem]">
        {detailed && (
          <ul className="mb-3 space-y-1.5" aria-label={`${pkg.name} includes`}>
            {pkg.includes.map(id => (
              <li key={id} className="flex gap-2 leading-snug">
                <IconTick size={16} className="mt-0.5 shrink-0" />
                <span>{getService(id)?.name ?? id}</span>
              </li>
            ))}
          </ul>
        )}
        <ul className="space-y-1.5 text-muted" aria-label={detailed ? 'Also included' : `${pkg.name} includes`}>
          {pkg.extras.map(extra => (
            <li key={extra} className="flex gap-2 leading-snug">
              <span className="w-4 shrink-0 text-center font-mono text-gilt" aria-hidden="true">
                +
              </span>
              <span>{extra}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-auto pt-6">
        {pkg.available ? (
          <SiteLink href="/contact/" className={`button button-small w-full ${pkg.featured ? '' : 'button-quiet'}`}>
            Ask about {pkg.name}
          </SiteLink>
        ) : (
          <p className="stamp text-margin">Not taking new clients on this package</p>
        )}
      </div>
    </article>
  );
}
