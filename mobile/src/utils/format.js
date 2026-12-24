/** One canonical form for every email we send or compare: " Ali@Gmail.com " -> "ali@gmail.com". */
export const normalizeEmail = (email = '') => email.trim().toLowerCase();

/** "ali.raza@gmail.com" -> "a***@gmail.com" (S08 Verify OTP subtitle). */
export function maskEmail(email = '') {
  const [name, domain] = email.split('@');
  if (!name || !domain) return email;
  return `${name[0]}***@${domain}`;
}

/** "Ali Raza" -> "AR" for avatar placeholders. */
export function getInitials(fullName = '') {
  return fullName
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
}

export const getFirstName = (fullName = '') => fullName.trim().split(/\s+/)[0] ?? '';

export function getGreeting(date = new Date()) {
  const hour = date.getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

/** Converts "2003-04-21" (API) <-> "21/04/2003" (input field). */
export function isoToDisplayDate(iso) {
  if (!iso) return '';
  const [year, month, day] = iso.slice(0, 10).split('-');
  return `${day}/${month}/${year}`;
}

export function displayToIsoDate(display) {
  const [day, month, year] = display.split('/');
  return `${year}-${month}-${day}`;
}

/** Formats seconds as mm:ss for the OTP resend timer. */
export function formatCountdown(totalSeconds) {
  const minutes = String(Math.floor(totalSeconds / 60)).padStart(2, '0');
  const seconds = String(totalSeconds % 60).padStart(2, '0');
  return `${minutes}:${seconds}`;
}

/** Suggests a username from a full name: "Ali Raza" -> "ali.raza". */
export const suggestUsername = (fullName = '') =>
  fullName
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, '')
    .split(/\s+/)
    .filter(Boolean)
    .join('.')
    .slice(0, 20);
