import React from 'react';
import { StyleSheet, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { AppText, Icon } from '../../../components';
import { getSkillLabel, getSport } from '../../../constants/sports';
import { colors, gradients, radius, spacing } from '../../../theme';

/**
 * Rating card per sport on S45. Ratings come from verified matches (EP-04), so in Epic 1
 * every sport shows "Unrated" with the self-declared skill level.
 */
export default function SportRatingCard({ sportId, skillLevel }) {
  const sport = getSport(sportId);
  return (
    <LinearGradient colors={gradients.arenaGlow} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.card}>
      <View style={styles.top}>
        <Icon name={sport.icon} size={20} color={colors.white} />
        <AppText variant="label">{sport.name}</AppText>
      </View>
      <AppText variant="h2">Unrated</AppText>
      <AppText variant="caption" style={styles.selfRated}>
        Self-rated: {getSkillLabel(skillLevel)}
      </AppText>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  card: { width: 160, padding: spacing.md, borderRadius: radius.card, gap: 4 },
  selfRated: { color: colors.white, opacity: 0.8 },
  top: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: spacing.xs },
});
