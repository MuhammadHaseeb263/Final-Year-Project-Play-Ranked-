/**
 * Counts failed logins per email and locks the email after too many (SCRUM-27).
 * Pure logic: time comes from `now`, so it is easy to test.
 */
export function createLoginLockout({ maxAttempts, lockMs, now }) {
  const failures = new Map(); // email -> { count, lockedUntil }

  return {
    /** Minutes left (rounded up) if the email is locked right now, otherwise 0. */
    minutesLocked(email) {
      const entry = failures.get(email);
      if (!entry?.lockedUntil) return 0;
      const msLeft = entry.lockedUntil - now();
      if (msLeft > 0) return Math.ceil(msLeft / 60000);
      failures.delete(email); // lock has run out: start counting again
      return 0;
    },
    recordFailure(email) {
      const entry = failures.get(email) ?? { count: 0, lockedUntil: 0 };
      entry.count += 1;
      if (entry.count >= maxAttempts) entry.lockedUntil = now() + lockMs;
      failures.set(email, entry);
    },
    reset(email) {
      failures.delete(email);
    },
  };
}
