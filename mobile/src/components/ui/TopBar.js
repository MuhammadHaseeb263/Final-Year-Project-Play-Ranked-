import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import AppText from './AppText';
import Icon from './Icon';
import { colors, sizes, spacing } from '../../theme';

/** Top app bar: back arrow, centred title, optional right action (e.g. lime "Save"). */
export default function TopBar({ title, onBack, rightLabel, onRightPress, rightDisabled = false }) {
  return (
    <View style={styles.bar}>
      <View style={styles.side}>
        {onBack && (
          <Pressable
            onPress={onBack}
            hitSlop={10}
            style={styles.backButton}
            accessibilityRole="button"
            accessibilityLabel="Go back"
          >
            <Icon name="chevron-back" size={24} />
          </Pressable>
        )}
      </View>
      <AppText variant="h3" numberOfLines={1} style={styles.title}>
        {title}
      </AppText>
      <View style={[styles.side, styles.right]}>
        {rightLabel && (
          <Pressable onPress={onRightPress} disabled={rightDisabled} hitSlop={10}>
            <AppText variant="button" color={rightDisabled ? 'muted' : 'lime'}>
              {rightLabel}
            </AppText>
          </Pressable>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: { height: 52, flexDirection: 'row', alignItems: 'center' },
  side: { width: 64 },
  right: { alignItems: 'flex-end' },
  title: { flex: 1, textAlign: 'center' },
  backButton: {
    width: sizes.touchTarget,
    height: sizes.touchTarget,
    borderRadius: 14,
    backgroundColor: colors.surface1,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: -spacing.xxs,
  },
});
