import React from 'react';
import { StyleSheet, View } from 'react-native';
import { AppText, Button, ProgressSteps, Screen } from '../../../components';
import AvatarPicker from '../components/AvatarPicker';
import ProfileBasicsFields from '../components/ProfileBasicsFields';
import { useProfileDraft } from '../ProfileDraftContext';
import useForm from '../../../hooks/useForm';
import useUsernameAvailability, { isUsernameBlocked } from '../hooks/useUsernameAvailability';
import { validateProfileBasicsForm } from '../../../utils/validation';
import { ROUTES } from '../../../navigation/routes';
import { spacing } from '../../../theme';

/** S10 Profile Setup 1/3 - Basics: avatar, display name, username, date of birth, gender, city. */
export default function ProfileBasicsScreen({ navigation }) {
  const { draft, updateDraft } = useProfileDraft();
  const { values, errors, setValue, handleSubmit } = useForm(draft, validateProfileBasicsForm);
  const usernameStatus = useUsernameAvailability(values.username);

  const next = handleSubmit((validValues) => {
    updateDraft(validValues);
    navigation.navigate(ROUTES.PROFILE_SPORTS);
  });

  return (
    <Screen footer={<Button title="Next" onPress={next} disabled={isUsernameBlocked(usernameStatus)} />}>
      <View style={styles.header}>
        <ProgressSteps total={3} current={1} />
        <AppText variant="h1">Let's build your player card</AppText>
      </View>
      <AvatarPicker uri={values.avatarFile?.uri} name={values.fullName} onChange={(file) => setValue('avatarFile', file)} />
      <View style={styles.fields}>
        <ProfileBasicsFields values={values} errors={errors} setValue={setValue} usernameStatus={usernameStatus} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { gap: spacing.md, marginTop: spacing.md, marginBottom: spacing.lg },
  fields: { marginTop: spacing.lg },
});
