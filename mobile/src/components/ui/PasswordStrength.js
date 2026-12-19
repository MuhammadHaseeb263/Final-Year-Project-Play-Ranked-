import React from 'react';
import { StyleSheet, View } from 'react-native';
import AppText from './AppText';
import Icon from './Icon';
import { getPasswordStrength, PASSWORD_RULES } from '../../utils/password';
import { colors, spacing } from '../../theme';

const SEGMENT_COLORS = [colors.error, colors.orange, colors.warning, colors.lime];

/** 4-segment strength meter (red to lime) plus the rule checklist (S05, S09). */
export default function PasswordStrength({ password }) {
  const { score, label, passedRuleIds } = getPasswordStrength(password);

  return (
    <View style={styles.container}>
      <View style={styles.meterRow}>
        {SEGMENT_COLORS.map((segmentColor, index) => (
          <View
            key={segmentColor}
            style={[
              styles.segment,
              { backgroundColor: index < score ? SEGMENT_COLORS[score - 1] : colors.border },
            ]}
          />
        ))}
      </View>
      {label ? (
        <AppText variant="caption" color="secondary">
          Strength: {label}
        </AppText>
      ) : null}
      <View style={styles.rules}>
        {PASSWORD_RULES.map((rule) => {
          const passed = passedRuleIds.includes(rule.id);
          return (
            <View key={rule.id} style={styles.ruleRow}>
              <Icon
                name={passed ? 'checkmark-circle' : 'ellipse-outline'}
                size={16}
                color={passed ? colors.lime : colors.textMuted}
              />
              <AppText variant="caption" color={passed ? 'primary' : 'muted'}>
                {rule.label}
              </AppText>
            </View>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: spacing.xs, marginTop: spacing.xs },
  meterRow: { flexDirection: 'row', gap: 6 },
  segment: { flex: 1, height: 4, borderRadius: 2 },
  rules: { flexDirection: 'row', flexWrap: 'wrap', rowGap: 6, columnGap: spacing.md },
  ruleRow: { flexDirection: 'row', alignItems: 'center', gap: 6, width: '46%' },
});
