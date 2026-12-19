import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { AppText, Button, Chip, ErrorBanner, ProgressSteps, Screen, SuccessOverlay, TopBar } from '../../../components';
import LocationCard from '../components/LocationCard';
import AvailabilityGrid from '../components/AvailabilityGrid';
import { useProfileDraft } from '../ProfileDraftContext';
import { toProfilePayload } from '../profileMapper';
import { useAuth } from '../../../context/AuthContext';
import { userService } from '../../../services';
import { VENUE_PREFERENCES } from '../../../constants/profile';
import { spacing } from '../../../theme';

const CELEBRATION_MS = 1500;

/**
 * S12 Profile Setup 3/3 - Availability and location. "Finish Setup" saves the whole draft,
 * uploads the photo, shows "You're in the game!" for 1.5 s, then opens Home.
 */
export default function ProfileAvailabilityScreen({ navigation }) {
  const { draft, updateDraft } = useProfileDraft();
  const { applyUser } = useAuth();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [celebrating, setCelebrating] = useState(false);

  const togglePreference = (value) =>
    updateDraft({
      venuePreferences: draft.venuePreferences.includes(value)
        ? draft.venuePreferences.filter((item) => item !== value)
        : [...draft.venuePreferences, value],
    });

  const finish = async () => {
    setSaving(true);
    setError('');
    try {
      const { avatarFile, ...profile } = draft;
      let updated = await userService.updateMe({ ...toProfilePayload(profile), profileCompleted: true });
      if (avatarFile) updated = await userService.uploadAvatar(avatarFile);
      setCelebrating(true);
      setTimeout(() => applyUser(updated), CELEBRATION_MS); // RootNavigator then shows Home
    } catch (saveError) {
      setError(saveError.message);
      setSaving(false);
    }
  };

  return (
    <Screen footer={<Button title="Finish Setup" onPress={finish} loading={saving} />}>
      <TopBar onBack={navigation.goBack} />
      <View style={styles.header}>
        <ProgressSteps total={3} current={3} />
        <AppText variant="h1">When and where do you play?</AppText>
      </View>
      <View style={styles.sections}>
        <ErrorBanner message={error} />
        <LocationCard
          location={draft.location}
          fallbackLabel={draft.city}
          radiusKm={draft.searchRadiusKm}
          onLocationChange={(location) => updateDraft({ location })}
          onRadiusChange={(searchRadiusKm) => updateDraft({ searchRadiusKm })}
        />
        <View style={styles.section}>
          <AppText variant="h3">Availability</AppText>
          <AvailabilityGrid value={draft.availability} onChange={(availability) => updateDraft({ availability })} />
        </View>
        <View style={styles.section}>
          <AppText variant="h3">Preferred venues</AppText>
          <View style={styles.chips}>
            {VENUE_PREFERENCES.map((option) => (
              <Chip key={option.value} label={option.label} selected={draft.venuePreferences.includes(option.value)} onPress={() => togglePreference(option.value)} />
            ))}
          </View>
        </View>
      </View>
      <SuccessOverlay visible={celebrating} title="You're in the game!" message="Your player card is ready. Let's find your first match." />
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { gap: spacing.md, marginBottom: spacing.lg },
  sections: { gap: spacing.lg },
  section: { gap: spacing.sm },
  chips: { flexDirection: 'row', gap: spacing.xs },
});
