import { useCallback, useState } from 'react';
import * as Location from 'expo-location';

/**
 * Asks for location permission (the OS shows the "PlayRanked uses your location..." dialog),
 * then returns { latitude, longitude, label } for the current position.
 */
export default function useCurrentLocation() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const locate = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setError('Location permission denied. You can still choose a city.');
        return null;
      }
      const { coords } = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
      const [place] = await Location.reverseGeocodeAsync(coords).catch(() => []);
      const label = [place?.district ?? place?.subregion, place?.city].filter(Boolean).join(', ') || 'Current location';
      return { latitude: coords.latitude, longitude: coords.longitude, label };
    } catch {
      setError('Could not get your location. Try again or choose a city.');
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  return { locate, loading, error };
}
