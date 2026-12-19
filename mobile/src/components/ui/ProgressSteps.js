import React from 'react';
import { StyleSheet, View } from 'react-native';
import AppText from './AppText';
import { colors, spacing } from '../../theme';

/** Segmented progress bar for the 3-step profile setup (S10-S12). */
export default function ProgressSteps({ total, current }) {
  return (
    <View style={styles.container} accessibilityLabel={`Step ${current} of ${total}`}>
      <View style={styles.row}>
        {Array.from({ length: total }, (_, index) => (
          <View key={index} style={[styles.segment, index < current && styles.filled]} />
        ))}
      </View>
      <AppText variant="caption" color="muted">
        Step {current} of {total}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: spacing.xs },
  row: { flexDirection: 'row', gap: spacing.xs },
  segment: { flex: 1, height: 6, borderRadius: 3, backgroundColor: colors.border },
  filled: { backgroundColor: colors.lime },
});
