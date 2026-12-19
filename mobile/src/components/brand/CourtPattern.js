import React from 'react';
import { StyleSheet, View } from 'react-native';
import { colors } from '../../theme';

/**
 * Faint court-line pattern drawn with plain Views (no image assets needed).
 * Decorative only, so it is hidden from screen readers and ignores touches.
 */
export default function CourtPattern({ opacity = 0.06, color = colors.text }) {
  const line = { backgroundColor: color };
  return (
    <View pointerEvents="none" accessibilityElementsHidden importantForAccessibility="no-hide-descendants" style={[StyleSheet.absoluteFill, { opacity }]}>
      <View style={[styles.outer, { borderColor: color }]} />
      <View style={[styles.midLine, line]} />
      <View style={[styles.circle, { borderColor: color }]} />
      <View style={[styles.boxTop, { borderColor: color }]} />
      <View style={[styles.boxBottom, { borderColor: color }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  outer: { position: 'absolute', top: '8%', bottom: '8%', left: '10%', right: '10%', borderWidth: 2 },
  midLine: { position: 'absolute', top: '50%', left: '10%', right: '10%', height: 2 },
  circle: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    width: 140,
    height: 140,
    marginLeft: -70,
    marginTop: -70,
    borderRadius: 70,
    borderWidth: 2,
  },
  boxTop: { position: 'absolute', top: '8%', left: '30%', right: '30%', height: '12%', borderWidth: 2 },
  boxBottom: { position: 'absolute', bottom: '8%', left: '30%', right: '30%', height: '12%', borderWidth: 2 },
});
