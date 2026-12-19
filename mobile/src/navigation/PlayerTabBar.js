import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import AppText from '../components/ui/AppText';
import Icon from '../components/ui/Icon';
import { colors, spacing } from '../theme';

/**
 * Custom bottom tab bar: Home · Matches · Play (raised 64 px lime circle) · Tournaments · Profile.
 * Icons switch to the filled version when active (design system 4.4).
 */
const TAB_ICONS = {
  Home: 'home',
  Matches: 'calendar',
  Tournaments: 'trophy',
  ProfileTab: 'person',
};
const TAB_LABELS = { ProfileTab: 'Profile' };

export default function PlayerTabBar({ state, navigation }) {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.bar, { paddingBottom: Math.max(insets.bottom, spacing.xs) }]}>
      {state.routes.map((route, index) => {
        const focused = state.index === index;
        const onPress = () => {
          const event = navigation.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
          if (!focused && !event.defaultPrevented) navigation.navigate(route.name);
        };

        if (route.name === 'Play') {
          return (
            <Pressable key={route.key} onPress={onPress} style={styles.playWrapper} accessibilityRole="button" accessibilityLabel="Play">
              <View style={styles.playButton}>
                <Icon name="flash" size={30} color={colors.onLime} />
              </View>
            </Pressable>
          );
        }

        const tint = focused ? colors.lime : colors.textMuted;
        const icon = `${TAB_ICONS[route.name]}${focused ? '' : '-outline'}`;
        return (
          <Pressable
            key={route.key}
            onPress={onPress}
            style={styles.tab}
            accessibilityRole="tab"
            accessibilityState={{ selected: focused }}
          >
            <Icon name={icon} size={24} color={tint} />
            <AppText variant="caption" color={tint}>
              {TAB_LABELS[route.name] ?? route.name}
            </AppText>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    backgroundColor: colors.surface1,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: spacing.xs,
  },
  tab: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 2, minHeight: 52 },
  playWrapper: { flex: 1, alignItems: 'center' },
  playButton: {
    width: 64,
    height: 64,
    borderRadius: 32,
    marginTop: -28,
    backgroundColor: colors.lime,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 4,
    borderColor: colors.midnight,
    shadowColor: colors.lime,
    shadowOpacity: 0.55,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 0 },
    elevation: 10,
  },
});
