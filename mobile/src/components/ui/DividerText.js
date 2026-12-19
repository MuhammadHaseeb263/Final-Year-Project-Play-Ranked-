import React from 'react';
import { StyleSheet, View } from 'react-native';
import AppText from './AppText';
import { colors, spacing } from '../../theme';

/** Horizontal rule with centred text, e.g. "or" between email and Google sign-in. */
export default function DividerText({ text = 'or' }) {
  return (
    <View style={styles.row}>
      <View style={styles.line} />
      <AppText variant="caption" color="muted">
        {text}
      </AppText>
      <View style={styles.line} />
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  line: { flex: 1, height: 1, backgroundColor: colors.border },
});
