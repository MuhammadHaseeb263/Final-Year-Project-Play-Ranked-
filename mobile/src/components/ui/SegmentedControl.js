import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import AppText from './AppText';
import { colors, radius, spacing } from '../../theme';

/**
 * Single-choice segmented control (gender, skill level).
 * @param {{value: string, label: string}[]} options
 */
export default function SegmentedControl({ options, value, onChange, label, error, compact = false }) {
  return (
    <View style={styles.wrapper}>
      {label && (
        <AppText variant="label" color="secondary" style={styles.label}>
          {label}
        </AppText>
      )}
      <View style={[styles.track, compact && styles.trackCompact, error && { borderColor: colors.error }]}>
        {options.map((option) => {
          const selected = option.value === value;
          return (
            <Pressable
              key={option.value}
              onPress={() => onChange(option.value)}
              accessibilityRole="radio"
              accessibilityState={{ selected }}
              style={[styles.segment, selected && styles.segmentSelected]}
            >
              <AppText variant={compact ? 'caption' : 'label'} color={selected ? 'onLime' : 'secondary'}>
                {option.label}
              </AppText>
            </Pressable>
          );
        })}
      </View>
      {error ? (
        <AppText variant="caption" color="error" style={styles.error}>
          {error}
        </AppText>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { alignSelf: 'stretch' },
  label: { marginBottom: spacing.xs },
  track: {
    flexDirection: 'row',
    backgroundColor: colors.surface2,
    borderRadius: radius.input,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 4,
    height: 52,
  },
  trackCompact: { height: 40 },
  segment: { flex: 1, alignItems: 'center', justifyContent: 'center', borderRadius: 10 },
  segmentSelected: { backgroundColor: colors.lime },
  error: { marginTop: 6 },
});
