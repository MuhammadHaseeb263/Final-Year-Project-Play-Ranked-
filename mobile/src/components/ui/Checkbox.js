import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import AppText from './AppText';
import Icon from './Icon';
import { colors, spacing } from '../../theme';

export default function Checkbox({ checked, onChange, label, error, children }) {
  return (
    <View>
      <Pressable
        onPress={() => onChange(!checked)}
        style={styles.row}
        hitSlop={8}
        accessibilityRole="checkbox"
        accessibilityState={{ checked }}
      >
        <View
          style={[
            styles.box,
            checked && styles.boxChecked,
            error && !checked && { borderColor: colors.error },
          ]}
        >
          {checked && <Icon name="checkmark" size={16} color={colors.onLime} />}
        </View>
        {children ?? (
          <AppText variant="body" color="secondary" style={styles.label}>
            {label}
          </AppText>
        )}
      </Pressable>
      {error ? (
        <AppText variant="caption" color="error" style={styles.error}>
          {error}
        </AppText>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  box: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 1.5,
    borderColor: colors.border,
    backgroundColor: colors.surface2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  boxChecked: { backgroundColor: colors.lime, borderColor: colors.lime },
  label: { flex: 1 },
  error: { marginTop: 6, marginLeft: 34 },
});
