import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { Animated, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import AppText from '../components/ui/AppText';
import Icon from '../components/ui/Icon';
import { colors, radius, spacing } from '../theme';

/** Short confirmation messages ("Account created", "Profile updated") shown at the top. */
const ToastContext = createContext(null);
const VISIBLE_MS = 2600;

const TYPES = {
  success: { icon: 'checkmark-circle', color: colors.success },
  error: { icon: 'alert-circle', color: colors.error },
  info: { icon: 'information-circle', color: colors.blue },
};

export function ToastProvider({ children }) {
  const [toast, setToast] = useState(null);
  const translateY = useRef(new Animated.Value(-120)).current;
  const insets = useSafeAreaInsets();

  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type, id: Date.now() });
  }, []);

  useEffect(() => {
    if (!toast) return undefined;
    Animated.timing(translateY, { toValue: 0, duration: 300, useNativeDriver: true }).start();
    const timer = setTimeout(() => {
      Animated.timing(translateY, { toValue: -120, duration: 300, useNativeDriver: true }).start(() =>
        setToast(null),
      );
    }, VISIBLE_MS);
    return () => clearTimeout(timer);
  }, [toast, translateY]);

  const value = useMemo(() => ({ showToast }), [showToast]);
  const style = TYPES[toast?.type ?? 'success'];

  return (
    <ToastContext.Provider value={value}>
      {children}
      {toast && (
        <Animated.View
          accessibilityLiveRegion="polite"
          style={[styles.toast, { top: insets.top + spacing.xs, transform: [{ translateY }] }]}
        >
          <Icon name={style.icon} size={22} color={style.color} />
          <AppText variant="bodyMedium" style={styles.text}>
            {toast.message}
          </AppText>
        </Animated.View>
      )}
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) throw new Error('useToast must be used inside <ToastProvider>');
  return context;
}

const styles = StyleSheet.create({
  toast: {
    position: 'absolute',
    left: spacing.md,
    right: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    padding: spacing.md,
    borderRadius: radius.button,
    backgroundColor: colors.surface2,
    borderWidth: 1,
    borderColor: colors.border,
    shadowColor: '#000',
    shadowOpacity: 0.35,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 8 },
    elevation: 8,
  },
  text: { flex: 1 },
});
