/** City areas for the searchable city picker (Lahore-based content, per the prompt pack). */
export const CITIES = [
  'Gulberg, Lahore',
  'DHA, Lahore',
  'Johar Town, Lahore',
  'Model Town, Lahore',
  'Bahria Town, Lahore',
  'Wapda Town, Lahore',
  'Cantt, Lahore',
  'Iqbal Town, Lahore',
  'Faisal Town, Lahore',
  'Garden Town, Lahore',
  'Valencia, Lahore',
  'Askari, Lahore',
];

export const GENDERS = [
  { value: 'MALE', label: 'Male' },
  { value: 'FEMALE', label: 'Female' },
  { value: 'OTHER', label: 'Other' },
];

export const WEEK_DAYS = [
  { key: 'mon', label: 'Mon' },
  { key: 'tue', label: 'Tue' },
  { key: 'wed', label: 'Wed' },
  { key: 'thu', label: 'Thu' },
  { key: 'fri', label: 'Fri' },
  { key: 'sat', label: 'Sat' },
  { key: 'sun', label: 'Sun' },
];

export const TIME_SLOTS = [
  { key: 'morning', label: 'Morning' },
  { key: 'afternoon', label: 'Afternoon' },
  { key: 'evening', label: 'Evening' },
  { key: 'night', label: 'Night' },
];

export const VENUE_PREFERENCES = [
  { value: 'INDOOR', label: 'Indoor' },
  { value: 'OUTDOOR', label: 'Outdoor' },
];

export const SEARCH_RADIUS = { min: 2, max: 50, default: 10 };

export const BIO_MAX_LENGTH = 150;
