import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { AppText } from '../../../components';
import { TIME_SLOTS, WEEK_DAYS } from '../../../constants/profile';
import { toggleSlot } from '../../../utils/profile';
import { colors, radius, spacing } from '../../../theme';

/**
 * Mon-Sun rows x Morning / Afternoon / Evening / Night toggles (S12).
 * value shape: { mon: ['morning', 'evening'], sat: ['night'] }
 */
export default function AvailabilityGrid({ value, onChange }) {
  return (
    <View style={styles.grid}>
      <View style={styles.row}>
        <View style={styles.dayCell} />
        {TIME_SLOTS.map((slot) => (
          <AppText key={slot.key} variant="caption" color="muted" align="center" style={styles.slotCell}>
            {slot.label}
          </AppText>
        ))}
      </View>
      {WEEK_DAYS.map((day) => (
        <View key={day.key} style={styles.row}>
          <AppText variant="label" style={styles.dayCell}>
            {day.label}
          </AppText>
          {TIME_SLOTS.map((slot) => {
            const selected = value[day.key]?.includes(slot.key) ?? false;
            return (
              <Pressable
                key={slot.key}
                onPress={() => onChange(toggleSlot(value, day.key, slot.key))}
                accessibilityRole="checkbox"
                accessibilityState={{ checked: selected }}
                accessibilityLabel={`${day.label} ${slot.label}`}
                style={[styles.slotCell, styles.toggle, selected && styles.toggleOn]}
              />
            );
          })}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: { gap: spacing.xs },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
  dayCell: { width: 40 },
  slotCell: { flex: 1 },
  toggle: { height: 36, borderRadius: radius.pill, backgroundColor: colors.surface2, borderWidth: 1, borderColor: colors.border },
  toggleOn: { backgroundColor: colors.lime, borderColor: colors.lime },
});
