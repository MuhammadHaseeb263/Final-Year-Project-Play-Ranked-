import React from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { AppText, Icon } from '../../../components';
import { colors, spacing } from '../../../theme';

/** Row in the S45 profile menu (Edit profile, Settings, Log out...). */
export default function ProfileMenuItem({ icon, label, onPress, destructive = false, trailing }) {
  const tint = destructive ? colors.error : colors.text;
  return (
    <Pressable onPress={onPress} accessibilityRole="button" style={({ pressed }) => [styles.row, pressed && styles.pressed]}>
      <Icon name={icon} size={22} color={tint} />
      <AppText variant="bodyMedium" color={tint} style={styles.label}>
        {label}
      </AppText>
      {trailing}
      {!destructive && <Icon name="chevron-forward" size={18} color={colors.textMuted} />}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, minHeight: 52, paddingHorizontal: spacing.md },
  pressed: { backgroundColor: colors.surface2 },
  label: { flex: 1 },
});
