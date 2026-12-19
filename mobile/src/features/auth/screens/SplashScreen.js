import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { AppText, CourtPattern, Logo } from '../../../components';
import { colors, spacing } from '../../../theme';

const BAR_WIDTH = 120;

/** S01 Splash: logo, tagline and a thin lime loading bar that fills while the session loads. */
export default function SplashScreen() {
  const progress = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(progress, { toValue: 1, duration: 1800, useNativeDriver: false }).start();
  }, [progress]);

  return (
    <View style={styles.container}>
      <CourtPattern />
      <LinearGradient
        colors={['rgba(198,255,61,0)', 'rgba(198,255,61,0.16)', 'rgba(198,255,61,0)']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.streak}
      />
      <View style={styles.center}>
        <Logo />
        <AppText variant="body" color="secondary" style={styles.tagline}>
          Find. Play. Rank up.
        </AppText>
      </View>
      <View style={styles.track}>
        <Animated.View
          style={[styles.fill, { width: progress.interpolate({ inputRange: [0, 1], outputRange: [0, BAR_WIDTH] }) }]}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.midnight, alignItems: 'center', justifyContent: 'center' },
  streak: { position: 'absolute', top: '-20%', left: '-40%', width: '180%', height: 160, transform: [{ rotate: '-35deg' }] },
  center: { alignItems: 'center' },
  tagline: { marginTop: spacing.xs, fontSize: 14 },
  track: { position: 'absolute', bottom: 96, width: BAR_WIDTH, height: 3, borderRadius: 2, backgroundColor: colors.border, overflow: 'hidden' },
  fill: { height: 3, backgroundColor: colors.lime },
});
