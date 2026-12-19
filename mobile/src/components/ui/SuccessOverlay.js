import React, { useEffect, useRef } from 'react';
import { Animated, Modal, StyleSheet, View } from 'react-native';
import AppText from './AppText';
import Button from './Button';
import Icon from './Icon';
import { colors, radius, spacing } from '../../theme';

/**
 * Success modal: lime check scales 0.8 -> 1 with a small bounce (design system 4.6).
 * Used by S09 "Password updated" and S12 "You're in the game!".
 */
export default function SuccessOverlay({ visible, title, message, actionLabel, onAction }) {
  const scale = useRef(new Animated.Value(0.8)).current;

  useEffect(() => {
    if (!visible) return;
    scale.setValue(0.8);
    Animated.spring(scale, { toValue: 1, friction: 4, useNativeDriver: true }).start();
  }, [visible, scale]);

  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.backdrop}>
        <View style={styles.card}>
          <Animated.View style={[styles.check, { transform: [{ scale }] }]}>
            <Icon name="checkmark" size={44} color={colors.onLime} />
          </Animated.View>
          <AppText variant="h2" align="center">
            {title}
          </AppText>
          {message && (
            <AppText variant="body" color="secondary" align="center">
              {message}
            </AppText>
          )}
          {actionLabel && <Button title={actionLabel} onPress={onAction} style={styles.button} />}
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: { flex: 1, backgroundColor: colors.overlay, justifyContent: 'center', padding: spacing.lg },
  card: {
    backgroundColor: colors.surface1,
    borderRadius: radius.card,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.lg,
    alignItems: 'center',
    gap: spacing.sm,
  },
  check: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: colors.lime,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xs,
  },
  button: { marginTop: spacing.sm },
});
