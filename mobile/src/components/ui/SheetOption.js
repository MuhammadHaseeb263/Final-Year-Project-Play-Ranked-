import React from 'react';
import { Pressable, StyleSheet } from 'react-native';
import AppText from './AppText';
import Icon from './Icon';
import { colors, radius, spacing } from '../../theme';

/** One tappable row inside a BottomSheet (photo options, city list, Google accounts). */
export default function SheetOption({ icon, label, description, onPress, destructive = false, selected = false, leftElement }) {
  const tint = destructive ? colors.error : colors.text;

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}
    >
      {leftElement ?? (icon && <Icon name={icon} size={22} color={tint} />)}
      <AppText variant="bodyMedium" color={tint} style={styles.label}>
        {label}
        {description ? (
          <AppText variant="caption" color="muted">
            {'\n'}
            {description}
          </AppText>
        ) : null}
      </AppText>
      {selected && <Icon name="checkmark-circle" size={22} color={colors.lime} />}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    minHeight: 52,
    paddingHorizontal: spacing.sm,
    borderRadius: radius.input,
  },
  pressed: { backgroundColor: colors.surface2 },
  label: { flex: 1 },
});
