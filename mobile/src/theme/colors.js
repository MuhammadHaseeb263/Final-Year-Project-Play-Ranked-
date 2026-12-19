/**
 * "Night Arena" colour tokens from the PlayRanked design system (prompt pack, section 4.1).
 * Never hard-code a hex value in a screen; import from here instead.
 */
export const colors = {
  midnight: '#0B1020',
  surface1: '#141B31',
  surface2: '#1C2542',
  border: '#2A3558',

  lime: '#C6FF3D',
  onLime: '#0B1020',
  blue: '#3D7BFF',
  violet: '#7C5CFF',
  orange: '#FF7A2F',

  success: '#2EE59D',
  warning: '#FFB547',
  error: '#FF5C6C',

  gold: '#FFD24D',
  silver: '#C9D1E3',
  bronze: '#D9915B',

  text: '#FFFFFF',
  textSecondary: '#A9B3CF',
  textMuted: '#6E7A9C',

  white: '#FFFFFF',
  overlay: 'rgba(11, 16, 32, 0.72)',
  transparent: 'transparent',
};

/** Gradients are [startColour, endColour] pairs used with expo-linear-gradient at 135 degrees. */
export const gradients = {
  voltRush: [colors.lime, colors.success],
  arenaGlow: [colors.blue, colors.violet],
  photoOverlay: ['rgba(11,16,32,0)', 'rgba(11,16,32,0.92)'],
};

/** Every role has its own accent colour so users always know which mode they are in. */
export const roleAccent = {
  PLAYER: colors.lime,
  ORGANIZER: colors.violet,
  VENDOR: colors.orange,
  ADMIN: colors.blue,
};
