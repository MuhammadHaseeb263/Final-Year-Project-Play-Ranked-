import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { createLoginLockout } from '../loginLockout';

describe('createLoginLockout (SCRUM-27)', () => {
  const setup = () => {
    let time = 0;
    const lockout = createLoginLockout({ maxAttempts: 5, lockMs: 15 * 60000, now: () => time });
    return { lockout, advance: (ms) => { time += ms; } };
  };
  it('is not locked before the 5th failure', () => {
    const { lockout } = setup();
    for (let i = 0; i < 4; i++) lockout.recordFailure('a@b.com');
    assert.equal(lockout.minutesLocked('a@b.com'), 0);
  });
  it('locks for 15 minutes after 5 failures, then unlocks by itself', () => {
    const { lockout, advance } = setup();
    for (let i = 0; i < 5; i++) lockout.recordFailure('a@b.com');
    assert.equal(lockout.minutesLocked('a@b.com'), 15);
    advance(14 * 60000 + 1);
    assert.equal(lockout.minutesLocked('a@b.com'), 1);
    advance(60000);
    assert.equal(lockout.minutesLocked('a@b.com'), 0);
  });
  it('a successful login resets the count; other emails are not affected', () => {
    const { lockout } = setup();
    for (let i = 0; i < 4; i++) lockout.recordFailure('a@b.com');
    lockout.reset('a@b.com');
    lockout.recordFailure('a@b.com');
    assert.equal(lockout.minutesLocked('a@b.com'), 0);
    assert.equal(lockout.minutesLocked('other@b.com'), 0);
  });
});
