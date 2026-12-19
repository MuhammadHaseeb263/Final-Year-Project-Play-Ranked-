import { colors } from '../theme/colors';

export const ROLES = {
  PLAYER: 'PLAYER',
  ORGANIZER: 'ORGANIZER',
  VENDOR: 'VENDOR',
};

/** Options shown on S04 Role Selection. */
export const ROLE_OPTIONS = [
  {
    value: ROLES.PLAYER,
    title: 'Player',
    subtitle: 'Find opponents, book venues, climb rankings',
    icon: 'tennisball-outline',
    accent: colors.lime,
  },
  {
    value: ROLES.ORGANIZER,
    title: 'Tournament Organiser',
    subtitle: 'Create and run tournaments',
    icon: 'trophy-outline',
    accent: colors.violet,
  },
  {
    value: ROLES.VENDOR,
    title: 'Venue Vendor',
    subtitle: 'List your venue and manage bookings',
    icon: 'business-outline',
    accent: colors.orange,
  },
];

export const getRoleOption = (role) =>
  ROLE_OPTIONS.find((option) => option.value === role) ?? ROLE_OPTIONS[0];
