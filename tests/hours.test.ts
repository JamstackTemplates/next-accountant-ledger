import assert from 'node:assert/strict';
import { test } from 'node:test';
import { DAYS, openingLabel, validateHours, type OpeningHours } from '../lib/hours.ts';

const hours: OpeningHours[] = DAYS.map(day => day === 'Monday' ? { day } : { day, opens: '09:00', closes: '17:00' });
const at = (date: string, zone = 'America/New_York') => openingLabel(hours, zone, new Date(date));
test('opening inclusive, closing exclusive; business zone wins over visitor zone', () => {
  assert.equal(at('2026-11-17T13:59:00Z'), 'Closed · opens today at 09:00');
  assert.equal(at('2026-11-17T14:00:00Z'), 'Open now · until 17:00');
  assert.equal(at('2026-11-17T22:00:00Z'), 'Closed · opens Wednesday at 09:00');
  assert.equal(at('2026-11-17T14:00:00Z', 'Asia/Tokyo'), 'Closed · opens Wednesday at 09:00');
});
test('closed weekdays and week wrap find the next service', () => {
  assert.equal(at('2026-11-16T18:00:00Z'), 'Closed · opens Tuesday at 09:00');
  assert.equal(at('2026-11-15T23:00:00Z'), 'Closed · opens Tuesday at 09:00');
  assert.equal(openingLabel(DAYS.map(day => ({ day })), 'UTC'), 'Closed · see opening hours');
});
test('missing/invalid zones stay neutral and DST changes preserve local service times', () => {
  assert.equal(at('2026-11-17T14:00:00Z', ''), 'See opening hours');
  assert.equal(at('2026-11-17T14:00:00Z', 'Mars/Base'), 'See opening hours');
  assert.equal(at('2026-03-08T12:59:00Z'), 'Closed · opens today at 09:00');
  assert.equal(at('2026-03-08T13:00:00Z'), 'Open now · until 17:00');
  assert.equal(at('2026-11-01T13:59:00Z'), 'Closed · opens today at 09:00');
  assert.equal(at('2026-11-01T14:00:00Z'), 'Open now · until 17:00');
});
test('invalid/incomplete/overnight intervals name the weekday to fix', () => {
  assert.doesNotThrow(() => validateHours(hours));
  for (const opens of ['24:00', '9:00', '18:00']) assert.throws(() => validateHours(hours.map(x => x.day === 'Tuesday' ? { ...x, opens } : x)), /Tuesday/);
  assert.throws(() => validateHours(hours.slice(1)), /Monday/);
  assert.throws(() => validateHours(hours.map(x => x.day === 'Tuesday' ? { ...x, closes: undefined } : x)), /Tuesday/);
});

import { openingHours } from '../content/business.ts';

const londonHours = hours.map(({ day }) => day === 'Saturday' || day === 'Sunday'
  ? { day }
  : { day, opens: '08:30', closes: day === 'Friday' ? '16:00' : '17:30' });
const practiceAt = (isoString: string) => openingLabel(londonHours, 'Europe/London', new Date(isoString));

test('the configured practice hours form a valid schedule when supplied', () => {
  if (openingHours.length) assert.doesNotThrow(() => validateHours(openingHours));
});

test('practice opening hours for Friday 15:59/16:00, Monday 08:29/08:30, and DST transitions', () => {
  // Friday 2026-11-20 (GMT): closes at 16:00
  assert.equal(practiceAt('2026-11-20T15:59:00Z'), 'Open now · until 16:00');
  assert.equal(practiceAt('2026-11-20T16:00:00Z'), 'Closed · opens Monday at 08:30');

  // Monday 2026-11-23 (GMT): opens at 08:30
  assert.equal(practiceAt('2026-11-23T08:29:00Z'), 'Closed · opens today at 08:30');
  assert.equal(practiceAt('2026-11-23T08:30:00Z'), 'Open now · until 17:30');

  // Autumn DST transition: Sunday 2026-10-25 clocks go back.
  // Monday 2026-10-26 is GMT (UTC+0)
  assert.equal(practiceAt('2026-10-26T08:29:00Z'), 'Closed · opens today at 08:30');
  assert.equal(practiceAt('2026-10-26T08:30:00Z'), 'Open now · until 17:30');

  // Spring DST transition: Sunday 2027-03-28 clocks go forward.
  // Monday 2027-03-29 is BST (UTC+1), so 08:30 BST is 07:30 UTC
  assert.equal(practiceAt('2027-03-29T07:29:00Z'), 'Closed · opens today at 08:30');
  assert.equal(practiceAt('2027-03-29T07:30:00Z'), 'Open now · until 17:30');
});
