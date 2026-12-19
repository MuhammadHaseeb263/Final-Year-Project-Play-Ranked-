import React from 'react';
import { StyleSheet, View } from 'react-native';
import Card from '../../../components/ui/Card';
import AppText from '../../../components/ui/AppText';
import Icon from '../../../components/ui/Icon';
import { colors, spacing } from '../../../theme';

/** Selectable role card on S04 (height 104). Selected = 2 px border in the role colour + check badge. */
export default function RoleCard({ option, selected, onPress }) {
  return (
    <Card onPress={onPress} selected={selected} accent={option.accent} style={styles.card}>
      <View style={[styles.iconWrap, { backgroundColor: `${option.accent}22` }]}>
        <Icon name={option.icon} size={28} color={option.accent} />
      </View>
      <View style={styles.text}>
        <AppText variant="h3">{option.title}</AppText>
        <AppText variant="caption" color="secondary">
          {option.subtitle}
        </AppText>
      </View>
      {selected && (
        <View style={[styles.check, { backgroundColor: option.accent }]}>
          <Icon name="checkmark" size={14} color={colors.onLime} />
        </View>
      )}
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { minHeight: 104, flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  iconWrap: { width: 56, height: 56, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  text: { flex: 1, gap: 4 },
  check: { position: 'absolute', top: 12, right: 12, width: 22, height: 22, borderRadius: 11, alignItems: 'center', justifyContent: 'center' },
});
