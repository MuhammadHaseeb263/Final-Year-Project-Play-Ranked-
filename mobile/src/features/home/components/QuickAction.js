import React from 'react';
import { StyleSheet, View } from 'react-native';
import { AppText, Card, Icon } from '../../../components';
import { colors, spacing } from '../../../theme';

/** Square shortcut tile on the Home screen (Find match, Book venue...). */
export default function QuickAction({ icon, label, accent = colors.lime, onPress }) {
  return (
    <Card onPress={onPress} style={styles.tile} accessibilityRole="button" accessibilityLabel={label}>
      <View style={[styles.iconWrap, { backgroundColor: `${accent}22` }]}>
        <Icon name={icon} size={22} color={accent} />
      </View>
      <AppText variant="caption" align="center" numberOfLines={2}>
        {label}
      </AppText>
    </Card>
  );
}

const styles = StyleSheet.create({
  tile: { flex: 1, alignItems: 'center', gap: spacing.xs, paddingVertical: spacing.md, paddingHorizontal: spacing.xs },
  iconWrap: { width: 44, height: 44, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
});
