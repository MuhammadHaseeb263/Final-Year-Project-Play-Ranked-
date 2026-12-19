import React from 'react';
import { Text } from 'react-native';
import { colors, textVariants } from '../../theme';

/**
 * Text with design-system variants, so screens never repeat font styles.
 * @param {'display'|'h1'|'h2'|'h3'|'body'|'bodyMedium'|'label'|'caption'|'button'|'number'} variant
 * @param {'primary'|'secondary'|'muted'|'lime'|'error'|'onLime'|string} color - token name or hex
 */
const COLOR_TOKENS = {
  primary: colors.text,
  secondary: colors.textSecondary,
  muted: colors.textMuted,
  lime: colors.lime,
  blue: colors.blue,
  error: colors.error,
  success: colors.success,
  onLime: colors.onLime,
};

export default function AppText({
  variant = 'body',
  color = 'primary',
  align,
  style,
  children,
  ...rest
}) {
  return (
    <Text
      style={[
        textVariants[variant],
        { color: COLOR_TOKENS[color] ?? color },
        align && { textAlign: align },
        style,
      ]}
      {...rest}
    >
      {children}
    </Text>
  );
}
