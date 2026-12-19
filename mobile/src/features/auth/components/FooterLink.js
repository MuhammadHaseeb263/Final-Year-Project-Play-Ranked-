import React from 'react';
import { Pressable, StyleSheet } from 'react-native';
import AppText from '../../../components/ui/AppText';

/** "Already have an account? Log in" style footer. */
export default function FooterLink({ text, linkText, onPress }) {
  return (
    <Pressable onPress={onPress} style={styles.row} hitSlop={8} accessibilityRole="link">
      <AppText variant="body" color="secondary" align="center">
        {text}{' '}
        <AppText variant="bodyMedium" color="lime">
          {linkText}
        </AppText>
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { alignSelf: 'center', paddingVertical: 8 },
});
