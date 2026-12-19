import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { colors, radius, spacing } from '../../theme';

/** Surface 1 card (radius 20, 1 px border). Becomes pressable when onPress is given. */
export default function Card({ children, onPress, style, selected = false, accent = colors.lime, ...rest }) {
  const cardStyle = [styles.card, selected && { borderColor: accent, borderWidth: 2 }, style];

  if (!onPress) {
    return (
      <View style={cardStyle} {...rest}>
        {children}
      </View>
    );
  }
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityState={{ selected }}
      style={({ pressed }) => [cardStyle, pressed && styles.pressed]}
      {...rest}
    >
      {children}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface1,
    borderRadius: radius.card,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
  },
  pressed: { transform: [{ scale: 0.98 }] },
});
