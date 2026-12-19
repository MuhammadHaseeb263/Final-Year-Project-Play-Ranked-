import React from 'react';
import { Pressable, StyleSheet } from 'react-native';
import AppText from './AppText';
import Icon from './Icon';
import { colors, radius, sizes, spacing } from '../../theme';

/** Pill chip (height 36). Selected = lime fill. Pass onRemove to show a close icon. */
export default function Chip({ label, selected = false, onPress, icon, onRemove, accent = colors.lime }) {
  const textColor = selected ? colors.onLime : colors.text;

  return (
    <Pressable
      onPress={onPress}
      disabled={!onPress && !onRemove}
      accessibilityRole="button"
      accessibilityState={{ selected }}
      style={({ pressed }) => [
        styles.chip,
        selected && { backgroundColor: accent, borderColor: accent },
        pressed && styles.pressed,
      ]}
    >
      {icon && <Icon name={icon} size={16} color={textColor} />}
      <AppText variant="label" color={textColor}>
        {label}
      </AppText>
      {onRemove && (
        <Pressable onPress={onRemove} hitSlop={10} accessibilityLabel={`Remove ${label}`}>
          <Icon name="close" size={16} color={textColor} />
        </Pressable>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    height: sizes.chipHeight,
    paddingHorizontal: spacing.md,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface2,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  pressed: { transform: [{ scale: 0.97 }] },
});
