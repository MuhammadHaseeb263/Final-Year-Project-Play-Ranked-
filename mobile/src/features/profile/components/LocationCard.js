import React from 'react';
import { StyleSheet, View } from 'react-native';
import Slider from '@react-native-community/slider';
import { LinearGradient } from 'expo-linear-gradient';
import { AppText, Button, Card, CourtPattern, Icon } from '../../../components';
import useCurrentLocation from '../hooks/useCurrentLocation';
import { SEARCH_RADIUS } from '../../../constants/profile';
import { colors, radius, spacing } from '../../../theme';

/** S12 location card: map-style preview with a lime pin, search-radius slider and "Use my current location". */
export default function LocationCard({ location, fallbackLabel, radiusKm, onLocationChange, onRadiusChange }) {
  const { locate, loading, error } = useCurrentLocation();

  const useCurrent = async () => {
    const found = await locate();
    if (found) onLocationChange(found);
  };

  return (
    <Card style={styles.card}>
      <LinearGradient colors={[colors.surface2, colors.midnight]} style={styles.map}>
        <CourtPattern opacity={0.1} />
        <View style={styles.radiusRing} />
        <Icon name="location" size={36} color={colors.lime} />
        <View style={styles.placeChip}>
          <AppText variant="caption">{location?.label ?? fallbackLabel ?? 'No location yet'}</AppText>
        </View>
      </LinearGradient>
      <View style={styles.sliderHeader}>
        <AppText variant="label" color="secondary">
          Search radius
        </AppText>
        <AppText variant="bodyMedium" color="lime">
          {radiusKm} km
        </AppText>
      </View>
      <Slider
        minimumValue={SEARCH_RADIUS.min}
        maximumValue={SEARCH_RADIUS.max}
        step={1}
        value={radiusKm}
        onValueChange={onRadiusChange}
        minimumTrackTintColor={colors.lime}
        maximumTrackTintColor={colors.border}
        thumbTintColor={colors.lime}
        accessibilityLabel="Search radius in kilometres"
      />
      <Button title="Use my current location" variant="secondary" icon="navigate-outline" onPress={useCurrent} loading={loading} />
      {error ? (
        <AppText variant="caption" color="error">
          {error}
        </AppText>
      ) : null}
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { gap: spacing.sm },
  map: { height: 150, borderRadius: radius.input, overflow: 'hidden', alignItems: 'center', justifyContent: 'center' },
  radiusRing: {
    position: 'absolute',
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 1,
    borderColor: colors.lime,
    backgroundColor: 'rgba(198,255,61,0.08)',
  },
  placeChip: {
    position: 'absolute',
    bottom: spacing.xs,
    left: spacing.xs,
    backgroundColor: colors.midnight,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
  },
  sliderHeader: { flexDirection: 'row', justifyContent: 'space-between', marginTop: spacing.xs },
});
