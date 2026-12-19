import React from 'react';
import { StyleSheet, View } from 'react-native';
import AppText from '../../../components/ui/AppText';
import { spacing } from '../../../theme';

/** H1 title + secondary subtitle used at the top of every auth form. */
export default function AuthHeader({ title, subtitle, children }) {
  return (
    <View style={styles.container}>
      {children}
      <AppText variant="h1">{title}</AppText>
      {subtitle ? (
        <AppText variant="body" color="secondary">
          {subtitle}
        </AppText>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: spacing.xs, marginTop: spacing.md, marginBottom: spacing.lg },
});
