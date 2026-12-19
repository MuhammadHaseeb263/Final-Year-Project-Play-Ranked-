import React from 'react';
import { StyleSheet, View } from 'react-native';
import { AppText, Card, Icon } from '../../../components';
import SkillLevelRow from './SkillLevelRow';
import useSportsSelection from '../hooks/useSportsSelection';
import { SPORTS } from '../../../constants/sports';
import { colors, spacing } from '../../../theme';

/**
 * S11: 2-column grid of sport cards. Selected card = lime border + check,
 * and a skill-level row appears for every selected sport.
 */
export default function SportGrid({ sports, onChange }) {
  const { isSelected, toggle, setSkill } = useSportsSelection(sports, onChange);

  return (
    <View style={styles.container}>
      <View style={styles.grid}>
        {SPORTS.map((sport) => {
          const selected = isSelected(sport.id);
          return (
            <Card key={sport.id} selected={selected} onPress={() => toggle(sport.id)} style={styles.card}>
              <Icon name={sport.icon} size={32} color={selected ? colors.lime : colors.textSecondary} />
              <AppText variant="bodyMedium">{sport.name}</AppText>
              {selected && (
                <View style={styles.check}>
                  <Icon name="checkmark" size={14} color={colors.onLime} />
                </View>
              )}
            </Card>
          );
        })}
      </View>
      {sports.length > 0 && (
        <View style={styles.skills}>
          <AppText variant="h3">Your level</AppText>
          {sports.map((sport) => (
            <SkillLevelRow key={sport.sportId} sportId={sport.sportId} skillLevel={sport.skillLevel} onChange={(level) => setSkill(sport.sportId, level)} />
          ))}
          <AppText variant="caption" color="muted">
            You'll be Unrated until your first verified match.
          </AppText>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: spacing.lg },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  card: { width: '48%', height: 110, justifyContent: 'center', alignItems: 'center', gap: spacing.xs },
  check: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: colors.lime,
    alignItems: 'center',
    justifyContent: 'center',
  },
  skills: { gap: spacing.sm },
});
