import React from 'react';
import { StyleSheet, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import AppText from '../../../components/ui/AppText';
import Icon from '../../../components/ui/Icon';
import CourtPattern from '../../../components/brand/CourtPattern';
import { colors, radius, spacing } from '../../../theme';

/**
 * One onboarding slide: a gradient hero card (top 55%) with an illustration built from icons,
 * a feature chip, then the title and subtitle.
 */
export default function OnboardingSlide({ slide, width }) {
  return (
    <View style={[styles.slide, { width }]}>
      <LinearGradient colors={slide.gradient} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.hero}>
        <CourtPattern opacity={0.14} color={colors.midnight} />
        <View style={styles.iconRow}>
          {slide.icons.map((icon, index) => (
            <View key={icon} style={[styles.iconBubble, index === 1 && styles.iconBubbleMain]}>
              <Icon name={icon} size={index === 1 ? 56 : 32} color={colors.midnight} />
            </View>
          ))}
        </View>
        <View style={styles.chip}>
          <Icon name="sparkles" size={14} color={colors.lime} />
          <AppText variant="label">{slide.chip}</AppText>
        </View>
      </LinearGradient>
      <View style={styles.text}>
        <AppText variant="h1">{slide.title}</AppText>
        <AppText variant="body" color="secondary">
          {slide.subtitle}
        </AppText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  slide: { paddingHorizontal: spacing.screenX },
  hero: {
    height: 380,
    borderRadius: radius.card + 8,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  iconBubble: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: 'rgba(255,255,255,0.35)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconBubbleMain: { width: 120, height: 120, borderRadius: 60, backgroundColor: 'rgba(255,255,255,0.55)' },
  chip: {
    position: 'absolute',
    bottom: spacing.md,
    left: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: spacing.sm,
    height: 32,
    borderRadius: radius.pill,
    backgroundColor: colors.midnight,
  },
  text: { gap: spacing.xs, marginTop: spacing.lg },
});
