import { isStrongPassword } from './password';
import { BIO_MAX_LENGTH } from '../constants/profile';

/**
 * Pure validation functions. Each returns an error message string, or '' when the value is valid.
 * Form-level validators return an object { fieldName: message } containing only invalid fields.
 */
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const USERNAME_PATTERN = /^[a-z0-9_.]{3,20}$/;
const NAME_PATTERN = /^[A-Za-z][A-Za-z .'-]{1,49}$/;
const DATE_PATTERN = /^(\d{2})\/(\d{2})\/(\d{4})$/;
export const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/png'];
const MIN_AGE = 13;

export const validateRequired = (value, label) =>
  String(value ?? '').trim() ? '' : `${label} is required`;

export function validateEmail(email) {
  const value = String(email ?? '').trim();
  if (!value) return 'Email is required';
  return EMAIL_PATTERN.test(value) ? '' : 'Enter a valid email';
}

export function validateFullName(name) {
  const value = String(name ?? '').trim();
  if (!value) return 'Full name is required';
  return NAME_PATTERN.test(value) ? '' : 'Use 2-50 letters, spaces, dots or hyphens';
}

export function validateNewPassword(password) {
  if (!password) return 'Password is required';
  return isStrongPassword(password) ? '' : 'Password does not meet all the rules';
}

export const validatePasswordMatch = (password, confirmPassword) =>
  password === confirmPassword ? '' : "Passwords don't match";

export function validateUsername(username) {
  const value = String(username ?? '').trim();
  if (!value) return 'Username is required';
  return USERNAME_PATTERN.test(value)
    ? ''
    : 'Use 3-20 lowercase letters, numbers, dots or underscores';
}

/** Accepts DD/MM/YYYY, checks the date exists and the user is at least 13. */
export function validateDateOfBirth(text, today = new Date()) {
  const value = String(text ?? '').trim();
  if (!value) return 'Date of birth is required';
  const match = DATE_PATTERN.exec(value);
  if (!match) return 'Use the format DD/MM/YYYY';
  const [, day, month, year] = match.map(Number);
  const date = new Date(year, month - 1, day);
  const exists =
    date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day;
  if (!exists) return 'Enter a real date';
  if (date > today) return 'Date of birth cannot be in the future';
  const minAgeDate = new Date(today.getFullYear() - MIN_AGE, today.getMonth(), today.getDate());
  return date <= minAgeDate ? '' : `You must be at least ${MIN_AGE} years old`;
}

export const validateBio = (bio) =>
  String(bio ?? '').length <= BIO_MAX_LENGTH ? '' : `Bio can be at most ${BIO_MAX_LENGTH} characters`;

/** Profile pictures must be JPG or PNG (AC-05). */
export function validateImageFile(file) {
  if (!file) return '';
  const mimeType = file.mimeType ?? guessMimeType(file.uri);
  return ALLOWED_IMAGE_TYPES.includes(mimeType) ? '' : 'Only JPG or PNG allowed';
}

function guessMimeType(uri = '') {
  const extension = uri.split('?')[0].split('.').pop()?.toLowerCase();
  if (extension === 'jpg' || extension === 'jpeg') return 'image/jpeg';
  if (extension === 'png') return 'image/png';
  return 'unknown';
}

/** Removes empty messages so `Object.keys(errors).length === 0` means "valid". */
export function compactErrors(errors) {
  return Object.fromEntries(Object.entries(errors).filter(([, message]) => Boolean(message)));
}

// ---------- form validators ----------

export const validateSignUpForm = (values) =>
  compactErrors({
    fullName: validateFullName(values.fullName),
    email: validateEmail(values.email),
    password: validateNewPassword(values.password),
    confirmPassword: validatePasswordMatch(values.password, values.confirmPassword),
    acceptedTerms: values.acceptedTerms ? '' : 'Please accept the Terms & Privacy Policy',
  });

export const validateLoginForm = (values) =>
  compactErrors({
    email: validateEmail(values.email),
    password: values.password ? '' : 'Password is required',
  });

export const validateResetPasswordForm = (values) =>
  compactErrors({
    password: validateNewPassword(values.password),
    confirmPassword: validatePasswordMatch(values.password, values.confirmPassword),
  });

export const validateProfileBasicsForm = (values) =>
  compactErrors({
    fullName: validateFullName(values.fullName),
    username: validateUsername(values.username),
    dateOfBirth: validateDateOfBirth(values.dateOfBirth),
    gender: validateRequired(values.gender, 'Gender'),
    city: validateRequired(values.city, 'City'),
  });

export const validateEditProfileForm = (values) =>
  compactErrors({
    ...validateProfileBasicsForm(values),
    bio: validateBio(values.bio),
    sports: values.sports?.length ? '' : 'Pick at least one sport',
  });
