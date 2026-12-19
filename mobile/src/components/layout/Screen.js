import React from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, spacing } from '../../theme';

/**
 * Base layout for every screen: Midnight background, safe areas, keyboard handling,
 * optional scrolling and an optional sticky footer (primary button area).
 */
export default function Screen({
  children,
  footer,
  scroll = true,
  padded = true,
  edges = ['top', 'bottom'],
  contentStyle,
  background,
}) {
  const body = scroll ? (
    <ScrollView
      contentContainerStyle={[styles.scrollContent, padded && styles.padded, contentStyle]}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
    >
      {children}
    </ScrollView>
  ) : (
    <View style={[styles.fill, padded && styles.padded, contentStyle]}>{children}</View>
  );

  return (
    <SafeAreaView style={styles.safeArea} edges={edges}>
      {background}
      <KeyboardAvoidingView
        style={styles.fill}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        {body}
        {/* The footer keeps the side gutter even on edge-to-edge screens. */}
        {footer && <View style={[styles.footer, styles.padded]}>{footer}</View>}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.midnight },
  fill: { flex: 1 },
  scrollContent: { flexGrow: 1, paddingBottom: spacing.lg },
  padded: { paddingHorizontal: spacing.screenX },
  footer: { paddingTop: spacing.sm, paddingBottom: spacing.sm, gap: spacing.sm },
});
