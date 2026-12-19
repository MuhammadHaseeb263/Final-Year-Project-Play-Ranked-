import React from 'react';
import { StyleSheet, View } from 'react-native';
import { AppText, Icon, SegmentedControl } from '../../../components';
import { getSport, SKILL_LEVELS } from '../../../constants/sports';
import { colors, radius, spacing } from '../../../theme';

/** Skill level picker for one selected sport: Beginner / Intermediate / Advanced / Pro. */
export default function SkillLevelRow({ sportId, skillLevel, onChange }) {
  const sport = getSport(sportId);

  return (
    <View style={styles.row}>
      <View style={styles.header}>
        <Icon name={sport.icon} size={18} color={colors.lime} />
        <AppText variant="label">{sport.name}</AppText>
      </View>
      <SegmentedControl compact options={SKILL_LEVELS} value={skillLevel} onChange={onChange} />
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    gap: spacing.xs,
    padding: spacing.sm,
    borderRadius: radius.input,
    backgroundColor: colors.surface1,
    borderWidth: 1,
    borderColor: colors.border,
  },
  header: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
});
