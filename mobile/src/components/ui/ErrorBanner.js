import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet } from 'react-native';
import AppText from './AppText';
import Icon from './Icon';
import { colors, radius, spacing } from '../../theme';

/** Red banner with a short shake each time `message` changes (S06 wrong credentials). */
export default function ErrorBanner({ message }) {
  const shake = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (!message) return;
    shake.setValue(0);
    Animated.sequence(
      [10, -10, 6, -6, 0].map((toValue) =>
        Animated.timing(shake, { toValue, duration: 60, useNativeDriver: true }),
      ),
    ).start();
  }, [message, shake]);

  if (!message) return null;

  return (
    <Animated.View
      accessibilityRole="alert"
      style={[styles.banner, { transform: [{ translateX: shake }] }]}
    >
      <Icon name="alert-circle" size={20} color={colors.error} />
      <AppText variant="bodyMedium" color="error" style={styles.text}>
        {message}
      </AppText>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    padding: spacing.sm,
    borderRadius: radius.input,
    borderWidth: 1,
    borderColor: colors.error,
    backgroundColor: 'rgba(255, 92, 108, 0.12)',
  },
  text: { flex: 1 },
});
