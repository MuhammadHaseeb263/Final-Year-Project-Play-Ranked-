import React from 'react';
import { StyleSheet, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import AppText from '../ui/AppText';
import Icon from '../ui/Icon';
import { colors, fontFamily, gradients } from '../../theme';

/** Lime-gradient rounded square with a lightning bolt, plus the "PlayRanked" wordmark. */
export default function Logo({ size = 72, showWordmark = true, wordmarkSize = 32, direction = 'column' }) {
  return (
    <View style={[styles.container, direction === 'row' && styles.row]}>
      <LinearGradient
        colors={gradients.voltRush}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[styles.mark, { width: size, height: size, borderRadius: size * 0.28 }]}
      >
        <Icon name="flash" size={size * 0.55} color={colors.onLime} />
      </LinearGradient>
      {showWordmark && (
        <AppText style={[styles.wordmark, { fontSize: wordmarkSize, lineHeight: wordmarkSize * 1.25 }]}>
          Play<AppText style={[styles.wordmark, styles.accent, { fontSize: wordmarkSize }]}>Ranked</AppText>
        </AppText>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', gap: 16 },
  row: { flexDirection: 'row', gap: 10 },
  mark: { alignItems: 'center', justifyContent: 'center' },
  wordmark: { fontFamily: fontFamily.headingBold, color: colors.text },
  accent: { color: colors.lime },
});
