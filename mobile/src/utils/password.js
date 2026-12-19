/**
 * Password policy shared by Sign Up (S05) and Reset Password (S09).
 * The backend enforces the same rules (backend/src/modules/auth/auth.validation.js).
 */
export const PASSWORD_RULES = [
  { id: 'length', label: 'At least 8 characters', test: (value) => value.length >= 8 },
  { id: 'upper', label: 'One uppercase letter', test: (value) => /[A-Z]/.test(value) },
  { id: 'number', label: 'One number', test: (value) => /\d/.test(value) },
  { id: 'symbol', label: 'One symbol (e.g. ! @ #)', test: (value) => /[^A-Za-z0-9]/.test(value) },
];

const STRENGTH_LABELS = ['Too weak', 'Weak', 'Fair', 'Good', 'Strong'];

/**
 * Returns how many rules pass (0-4) plus a label for the strength meter.
 * @param {string} password
 */
export function getPasswordStrength(password = '') {
  const passed = PASSWORD_RULES.filter((rule) => rule.test(password));
  const score = passed.length;
  return {
    score,
    label: password ? STRENGTH_LABELS[score] : '',
    passedRuleIds: passed.map((rule) => rule.id),
  };
}

export const isStrongPassword = (password = '') =>
  PASSWORD_RULES.every((rule) => rule.test(password));
