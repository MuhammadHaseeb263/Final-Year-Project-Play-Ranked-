import { DarkTheme } from '@react-navigation/native';
import { colors } from '../theme';

/** React Navigation theme matching Night Arena, so transitions never flash white. */
export const navigationTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    primary: colors.lime,
    background: colors.midnight,
    card: colors.surface1,
    text: colors.text,
    border: colors.border,
    notification: colors.error,
  },
};

export const stackScreenOptions = {
  headerShown: false,
  animation: 'slide_from_right',
  contentStyle: { backgroundColor: colors.midnight },
};
