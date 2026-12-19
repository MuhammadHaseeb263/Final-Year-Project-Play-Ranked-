import React from 'react';
import { ActivityIndicator, Pressable, StyleSheet, View } from 'react-native';
import AppText from './AppText';
import Icon from './Icon';
import { colors, radius, sizes, spacing } from '../../theme';

/**
 * Primary action button (height 56, radius 16). Pressed state scales to 0.97.
 * @param {'primary'|'secondary'|'ghost'|'destructive'|'light'} variant
 */
const VARIANTS = {
  primary: { background: colors.lime, text: colors.onLime, border: colors.lime },
  secondary: { background: colors.surface2, text: colors.text, border: colors.border },
  ghost: { background: colors.transparent, text: colors.lime, border: colors.lime },
  destructive: { background: colors.transparent, text: colors.error, border: colors.error },
  light: { background: colors.white, text: colors.onLime, border: colors.white },
};

export default function Button({
  title,
  onPress,
  variant = 'primary',
  icon,
  leftElement,
  loading = false,
  disabled = false,
  fullWidth = true,
  style,
  testID,
}) {
  const palette = VARIANTS[variant];
  const isDisabled = disabled || loading;

  return (
    <Pressable
      testID={testID}
      accessibilityRole="button"
      accessibilityState={{ disabled: isDisabled, busy: loading }}
      onPress={onPress}
      disabled={isDisabled}
      style={({ pressed }) => [
        styles.base,
        { backgroundColor: palette.background, borderColor: palette.border },
        fullWidth && styles.fullWidth,
        isDisabled && styles.disabled,
        pressed && styles.pressed,
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={palette.text} />
      ) : (
        <View style={styles.content}>
          {leftElement}
          {icon && <Icon name={icon} size={20} color={palette.text} />}
          <AppText variant="button" color={palette.text}>
            {title}
          </AppText>
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    height: sizes.buttonHeight,
    borderRadius: radius.button,
    borderWidth: 1,
    paddingHorizontal: spacing.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fullWidth: { alignSelf: 'stretch' },
  content: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
  disabled: { opacity: 0.45 },
  pressed: { transform: [{ scale: 0.97 }] },
});
