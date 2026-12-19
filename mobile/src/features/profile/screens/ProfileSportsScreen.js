import React from 'react';
import { StyleSheet, View } from 'react-native';
import { AppText, Button, ProgressSteps, Screen, TopBar } from '../../../components';
import SportGrid from '../components/SportGrid';
import { useProfileDraft } from '../ProfileDraftContext';
import { ROUTES } from '../../../navigation/routes';
import { spacing } from '../../../theme';

/** S11 Profile Setup 2/3 - Sports and skill. "Next" needs at least one sport. */
export default function ProfileSportsScreen({ navigation }) {
  const { draft, updateDraft } = useProfileDraft();

  return (
    <Screen
      footer={
        <Button title="Next" disabled={draft.sports.length === 0} onPress={() => navigation.navigate(ROUTES.PROFILE_AVAILABILITY)} />
      }
    >
      <TopBar onBack={navigation.goBack} />
      <View style={styles.header}>
        <ProgressSteps total={3} current={2} />
        <AppText variant="h1">Pick your sports</AppText>
        <AppText variant="body" color="secondary">
          We use this to match you with the right opponents.
        </AppText>
      </View>
      <SportGrid sports={draft.sports} onChange={(sports) => updateDraft({ sports })} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { gap: spacing.sm, marginBottom: spacing.lg },
});
