import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  taxDates,
  findNextTaxDate,
  calendarDaysBetween,
  getLondonYMD,
} from '../content/tax-dates.ts';
import { packages } from '../content/packages.ts';
import { businessStructuredData } from '../lib/structured-data.ts';

test('next tax date at 2027-01-31 23:59 London is 31 January entries ("today")', () => {
  // 2027-01-31 23:59 London is GMT (UTC+0), so 23:59:00Z
  const dateAt2359 = new Date('2027-01-31T23:59:00Z');
  assert.equal(getLondonYMD(dateAt2359), '2027-01-31');

  const next = findNextTaxDate(taxDates, dateAt2359);
  assert.ok(next);
  assert.equal(next.date.date, '2027-01-31');
  assert.equal(next.daysRemaining, 0);
  assert.equal(next.relativeLabel, 'today');
});

test('next tax date at 2027-02-01 00:00 London rolls over to mtd-q3-2026-27', () => {
  // 2027-02-01 00:00 London is GMT (UTC+0), so 00:00:00Z
  const dateAt0000 = new Date('2027-02-01T00:00:00Z');
  assert.equal(getLondonYMD(dateAt0000), '2027-02-01');

  const next = findNextTaxDate(taxDates, dateAt0000);
  assert.ok(next);
  assert.equal(next.date.id, 'mtd-q3-2026-27');
  assert.equal(next.date.date, '2027-02-07');
  assert.equal(next.daysRemaining, 6);
  assert.equal(next.relativeLabel, 'in 6 days');
});

test('day counts across BST start (2027-03-28) and end (2026-10-25) do not skip or repeat', () => {
  // Autumn 2026: BST ends on Sunday 2026-10-25
  const autumnDays = [
    '2026-10-23',
    '2026-10-24',
    '2026-10-25',
    '2026-10-26',
    '2026-10-27',
  ];
  for (let i = 0; i < autumnDays.length - 1; i++) {
    const diff = calendarDaysBetween(autumnDays[i], autumnDays[i + 1]);
    assert.equal(diff, 1, `Calendar days between ${autumnDays[i]} and ${autumnDays[i + 1]} must be 1`);
  }

  // Spring 2027: BST starts on Sunday 2027-03-28
  const springDays = [
    '2027-03-26',
    '2027-03-27',
    '2027-03-28',
    '2027-03-29',
    '2027-03-30',
  ];
  for (let i = 0; i < springDays.length - 1; i++) {
    const diff = calendarDaysBetween(springDays[i], springDays[i + 1]);
    assert.equal(diff, 1, `Calendar days between ${springDays[i]} and ${springDays[i + 1]} must be 1`);
  }
});

test('after the last entry, the next tax date returns null ("coming soon")', () => {
  const farFuture = new Date('2028-01-01T12:00:00Z');
  const next = findNextTaxDate(taxDates, farFuture);
  assert.equal(next, null);
});

test('audience filtering in next tax date', () => {
  const atDate = new Date('2026-12-01T12:00:00Z');
  // First overall date is paye-dec-2026 (employers)
  const employersNext = findNextTaxDate(taxDates, atDate, 'employers');
  assert.equal(employersNext?.date.id, 'paye-dec-2026');

  // For landlords, paye-dec-2026 is ignored, next is sa-online-2026-27 on 2027-01-31
  const landlordsNext = findNextTaxDate(taxDates, atDate, 'landlords');
  assert.equal(landlordsNext?.date.id, 'sa-online-2026-27');
});

test('owner edit simulation: package price change cascades to schema and formatters', () => {
  const pkg = packages.find(p => p.id === 'limited-company');
  assert.ok(pkg);
  const data = businessStructuredData();
  const offer = data.hasOfferCatalog.itemListElement.find((o: any) => o.name === 'Limited Company');
  assert.ok(offer);
  assert.equal((offer as any).price, (pkg.pricePence / 100).toFixed(2));
});
