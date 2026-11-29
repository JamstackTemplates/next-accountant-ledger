import assert from 'node:assert/strict';
import { test } from 'node:test';
import { mapAddress, openingHours, practiceDescription, practiceName, publicEmail } from '../content/business.ts';
import { audiences } from '../content/audiences.ts';
import { services, serviceLines } from '../content/services.ts';
import { packages, oneOffFees } from '../content/packages.ts';
import { taxDates, yearEndRules, getExpectedTaxYear } from '../content/tax-dates.ts';
import { businessStructuredData, jsonLd } from '../lib/structured-data.ts';

const urlSafeRegex = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const isoDateRegex = /^\d{4}-\d{2}-\d{2}$/;

test('business content has actionable required fields', () => {
  assert.ok(practiceName.trim(), 'practiceName: required');
  assert.ok(practiceDescription.trim(), 'practiceDescription: required');
  assert.match(publicEmail, /^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'publicEmail: valid public email required');
});

test('collections have unique URL-safe IDs', () => {
  const seen = new Set<string>();
  const check = (id: string, context: string) => {
    assert.match(id, urlSafeRegex, `${context} ID "${id}" must be lowercase URL-safe kebab-case`);
    assert.ok(!seen.has(id), `Duplicate ID "${id}" in ${context}`);
    seen.add(id);
  };

  for (const aud of audiences) check(aud.id, 'audiences');
  for (const line of serviceLines) check(line.id, 'serviceLines');
  for (const s of services) check(s.id, 'services');
  for (const p of packages) check(p.id, 'packages');
  for (const o of oneOffFees) check(o.id, 'oneOffFees');
  for (const t of taxDates) check(t.id, 'taxDates');
  for (const r of yearEndRules) check(r.id, 'yearEndRules');
});

test('references resolve correctly across collections', () => {
  const lineIds = new Set(serviceLines.map(l => l.id));
  const audienceIds = new Set(audiences.map(a => a.id));
  const serviceIds = new Set(services.map(s => s.id));

  for (const s of services) {
    assert.ok(lineIds.has(s.lineId), `service "${s.id}" has invalid lineId "${s.lineId}"`);
    for (const aud of s.suitsAudiences) {
      assert.ok(audienceIds.has(aud), `service "${s.id}" has invalid audienceId "${aud}"`);
    }
  }

  for (const p of packages) {
    for (const aud of p.audienceIds) {
      assert.ok(audienceIds.has(aud), `package "${p.id}" has invalid audienceId "${aud}"`);
    }
    for (const sId of p.includes) {
      assert.ok(serviceIds.has(sId), `package "${p.id}" includes unknown serviceId "${sId}"`);
    }
  }

  for (const t of taxDates) {
    for (const aud of t.audienceIds) {
      assert.ok(audienceIds.has(aud), `taxDate "${t.id}" has invalid audienceId "${aud}"`);
    }
  }

  for (const r of yearEndRules) {
    for (const aud of r.audienceIds) {
      assert.ok(audienceIds.has(aud), `yearEndRule "${r.id}" has invalid audienceId "${aud}"`);
    }
  }
});

test('package and fee prices are positive whole pence under £10,000', () => {
  const maxPence = 1000000; // £10,000 in pence
  for (const p of packages) {
    assert.ok(Number.isInteger(p.pricePence), `package "${p.id}" pricePence must be an integer`);
    assert.ok(p.pricePence > 0, `package "${p.id}" pricePence must be positive`);
    assert.ok(p.pricePence < maxPence, `package "${p.id}" pricePence must be under £10,000`);
    if (p.turnoverLimitPence !== null) {
      assert.ok(Number.isInteger(p.turnoverLimitPence), `package "${p.id}" turnoverLimitPence must be integer or null`);
      assert.ok(p.turnoverLimitPence > 0, `package "${p.id}" turnoverLimitPence must be positive`);
    }
  }

  for (const o of oneOffFees) {
    assert.ok(Number.isInteger(o.pricePence), `oneOffFee "${o.id}" pricePence must be an integer`);
    assert.ok(o.pricePence > 0, `oneOffFee "${o.id}" pricePence must be positive`);
    assert.ok(o.pricePence < maxPence, `oneOffFee "${o.id}" pricePence must be under £10,000`);
  }
});

test('exactly one package is featured', () => {
  const featured = packages.filter(p => p.featured);
  assert.equal(featured.length, 1, `Expected exactly one featured package, found ${featured.length}: ${featured.map(f => f.id).join(', ')}`);
  assert.equal(featured[0].id, 'limited-company');
});

test('tax dates are valid ISO dates sorted ascending with matching taxYear', () => {
  let prevDate = '';
  for (const t of taxDates) {
    assert.match(t.date, isoDateRegex, `taxDate "${t.id}" has invalid ISO date "${t.date}"`);
    assert.ok(t.date >= prevDate, `taxDate "${t.id}" (${t.date}) is out of order; must be >= previous date "${prevDate}"`);
    prevDate = t.date;

    const expectedTaxYear = getExpectedTaxYear(t.date);
    assert.equal(t.taxYear, expectedTaxYear, `taxDate "${t.id}" (${t.date}) has taxYear "${t.taxYear}", expected "${expectedTaxYear}"`);
  }
});

test('structured data reflects the visible business profile', () => {
  const data = businessStructuredData();
  assert.equal(data['@type'], 'AccountingService');
  assert.equal(data.name, practiceName);
  assert.equal(data.email, publicEmail);
  assert.equal(data.address, mapAddress || undefined);
  assert.equal(Boolean(data.openingHoursSpecification), openingHours.length > 0);
  assert.equal(data.hasOfferCatalog['@type'], 'OfferCatalog');
});

test('inline JSON-LD escapes closing script content without changing values', () => {
  const value = { name: '</script><script>alert(1)</script>', text: '< & >' };
  const encoded = jsonLd(value);
  assert.ok(!encoded.includes('<'), 'JSON-LD must escape <');
  assert.deepEqual(JSON.parse(encoded), value);
});
