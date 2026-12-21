import { displayToIsoDate, isoToDisplayDate } from '../../utils/format';
import { SEARCH_RADIUS } from '../../constants/profile';

/**
 * Every field a player may edit (US-05) with the value used while it is not set yet.
 * A function, so each form gets its own arrays and objects.
 */
const profileDefaults = () => ({
  fullName: '',
  username: '',
  dateOfBirth: null,
  gender: '',
  city: '',
  bio: '',
  sports: [],
  availability: {},
  searchRadiusKm: SEARCH_RADIUS.default,
  venuePreferences: [],
  location: null,
});

/** Fields a player may edit (US-05). Derived from the defaults, so the two lists cannot drift apart. */
export const EDITABLE_PROFILE_FIELDS = Object.keys(profileDefaults());

/** API user -> form values; null and missing fields get their default (dates shown as DD/MM/YYYY). */
export const toFormValues = (user) => {
  const defaults = profileDefaults();
  const values = Object.fromEntries(EDITABLE_PROFILE_FIELDS.map((field) => [field, user[field] ?? defaults[field]]));
  return { ...values, dateOfBirth: isoToDisplayDate(values.dateOfBirth) };
};

const TRIMMED_FIELDS = ['fullName', 'username', 'bio'];

/**
 * Form values -> API body (dates sent as YYYY-MM-DD, text trimmed).
 * Works on partial objects too, so Edit Profile can send only the changed fields.
 */
export const toProfilePayload = (values) => {
  const payload = { ...values };
  TRIMMED_FIELDS.forEach((field) => {
    if (typeof payload[field] === 'string') payload[field] = payload[field].trim();
  });
  if ('dateOfBirth' in payload) {
    payload.dateOfBirth = payload.dateOfBirth ? displayToIsoDate(payload.dateOfBirth) : null;
  }
  return payload;
};
