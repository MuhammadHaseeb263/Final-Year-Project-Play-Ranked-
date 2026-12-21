import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  displayToIsoDate,
  formatCountdown,
  getGreeting,
  getInitials,
  isoToDisplayDate,
  maskEmail,
  normalizeEmail,
  suggestUsername,
} from '../format';

describe('format helpers', () => {
  it('masks an email for the OTP screen', () => assert.equal(maskEmail('ali.raza@gmail.com'), 'a***@gmail.com'));
  it('builds initials from the first two names', () => assert.equal(getInitials('ali raza khan'), 'AR'));
  it('converts dates both ways', () => {
    assert.equal(isoToDisplayDate('2002-04-21T00:00:00.000Z'), '21/04/2002');
    assert.equal(displayToIsoDate('21/04/2002'), '2002-04-21');
    assert.equal(isoToDisplayDate(null), '');
  });
  it('formats the resend countdown', () => assert.equal(formatCountdown(45), '00:45'));
  it('greets by time of day', () => {
    assert.equal(getGreeting(new Date(2026, 0, 1, 9)), 'Good morning');
    assert.equal(getGreeting(new Date(2026, 0, 1, 14)), 'Good afternoon');
    assert.equal(getGreeting(new Date(2026, 0, 1, 20)), 'Good evening');
  });
  it('suggests a clean username', () => assert.equal(suggestUsername("  Ali O'Raza "), 'ali.oraza'));
  it('normalises emails for storing and comparing', () => {
    assert.equal(normalizeEmail('  Ali.Raza@Gmail.COM '), 'ali.raza@gmail.com');
    assert.equal(normalizeEmail(), '');
  });
});
