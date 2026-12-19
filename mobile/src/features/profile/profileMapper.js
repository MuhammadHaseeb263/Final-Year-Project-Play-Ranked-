import { displayToIsoDate, isoToDisplayDate } from '../../utils/format';

/** Fields a player may edit (US-05). Keeping one list avoids drift between setup and edit. */
export const EDITABLE_PROFILE_FIELDS = [
  'fullName',
  'username',
  'dateOfBirth',
  'gender',
  'city',
  'bio',
  'sports',
  'availability',
  'searchRadiusKm',
  'venuePreferences',
  'location',
];

/** API user -> form values (dates shown as DD/MM/YYYY). */
export const toFormValues = (user) => ({
  fullName: user.fullName ?? '',
  username: user.username ?? '',
  dateOfBirth: isoToDisplayDate(user.dateOfBirth),
  gender: user.gender ?? '',
  city: user.city ?? '',
  bio: user.bio ?? '',
  sports: user.sports ?? [],
  availability: user.availability ?? {},
  searchRadiusKm: user.searchRadiusKm ?? 10,
  venuePreferences: user.venuePreferences ?? [],
  location: user.location ?? null,
});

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
