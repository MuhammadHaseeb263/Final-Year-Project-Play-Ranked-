/**
 * Account-security policy (SCRUM-27). The backend enforces the same values
 * (backend/src/modules/auth); the mock API uses them in demo mode.
 */
export const SESSION = { accessTokenMinutes: 60 };
export const LOGIN_LOCKOUT = { maxAttempts: 5, lockMinutes: 15 };

export const MINUTE_MS = 60 * 1000;
