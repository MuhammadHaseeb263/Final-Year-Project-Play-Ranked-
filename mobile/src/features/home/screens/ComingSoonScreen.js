import React from 'react';
import { StyleSheet, View } from 'react-native';
import { AppText, Icon, Screen } from '../../../components';
import { colors, spacing } from '../../../theme';

/** Placeholder for tabs whose features belong to later epics (title and epic come from route params). */
export default function ComingSoonScreen({ route }) {
  const { title = 'Coming soon', epic } = route.params ?? {};
  return (
    <Screen scroll={false} edges={['top']}>
      <View style={styles.center}>
        <View style={styles.badge}>
          <Icon name="construct-outline" size={36} color={colors.lime} />
        </View>
        <AppText variant="h2" align="center">
          {title}
        </AppText>
        <AppText variant="body" color="secondary" align="center">
          This part of PlayRanked is being built{epic ? ` in ${epic}` : ''}.
        </AppText>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: spacing.sm, paddingHorizontal: spacing.lg },
  badge: {
    width: 80,
    height: 80,
    borderRadius: 24,
    backgroundColor: colors.surface1,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
});
