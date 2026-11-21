import { business } from '../content/business.ts';
import { packages } from '../content/packages.ts';
import { absoluteUrl } from './paths.ts';

/** AccountingService schema with address, hours, and offer catalog */
export function businessStructuredData() {
  const url = absoluteUrl('/');
  const feesUrl = absoluteUrl('/fees/');

  const openingHoursSpecification = business.hours
    .filter(h => h.opens && h.closes)
    .map(h => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: `https://schema.org/${h.day}`,
      opens: h.opens,
      closes: h.closes,
    }));

  const offerCatalog = {
    '@type': 'OfferCatalog',
    name: 'Fixed-Fee Accountancy Packages',
    itemListElement: packages.map(pkg => ({
      '@type': 'Offer',
      name: pkg.name,
      description: pkg.forWhom,
      price: (pkg.pricePence / 100).toFixed(2),
      priceCurrency: 'GBP',
      priceSpecification: {
        '@type': 'UnitPriceSpecification',
        price: (pkg.pricePence / 100).toFixed(2),
        priceCurrency: 'GBP',
        unitCode: 'MON',
        valueAddedTaxIncluded: false,
      },
      availability: pkg.available ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
      ...(feesUrl ? { url: feesUrl } : {}),
    })),
  };

  return {
    '@context': 'https://schema.org',
    '@type': 'AccountingService',
    name: business.name,
    description: business.introduction,
    email: business.email,
    telephone: business.phone,
    address: {
      '@type': 'PostalAddress',
      streetAddress: business.address.streetAddress,
      addressLocality: business.address.addressLocality,
      postalCode: business.address.postalCode,
      addressCountry: business.address.addressCountry,
    },
    openingHoursSpecification,
    hasOfferCatalog: offerCatalog,
    ...(url ? { url } : {}),
  };
}

/** Prevent content containing a closing script tag from escaping JSON-LD. */
export function jsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}
