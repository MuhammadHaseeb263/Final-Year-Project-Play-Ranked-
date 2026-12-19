import React, { useEffect, useMemo, useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { AppText, Button, ConfirmDialog, ErrorBanner, Screen, TextField, TopBar } from '../../../components';
import AvatarPicker from '../components/AvatarPicker';
import ProfileBasicsFields from '../components/ProfileBasicsFields';
import SportChipsEditor from '../components/SportChipsEditor';
import useForm from '../../../hooks/useForm';
import useUsernameAvailability, { isUsernameBlocked } from '../hooks/useUsernameAvailability';
import { EDITABLE_PROFILE_FIELDS, toFormValues, toProfilePayload } from '../profileMapper';
import { useAuth } from '../../../context/AuthContext';
import { useToast } from '../../../context/ToastContext';
import { validateEditProfileForm } from '../../../utils/validation';
import { diffChanges } from '../../../utils/profile';
import { BIO_MAX_LENGTH } from '../../../constants/profile';
import { spacing } from '../../../theme';

/**
 * S46 Edit Profile (US-05). Valid changes persist and show when reopened; invalid values
 * show a message and keep the saved values (AC-05). Leaving with unsaved edits asks
 * "Discard changes?".
 */
export default function EditProfileScreen({ navigation }) {
  const { user, updateProfile, uploadAvatar } = useAuth();
  const { showToast } = useToast();
  const initialValues = useMemo(() => toFormValues(user), [user]);
  const { values, errors, formError, isSubmitting, setValue, handleSubmit } = useForm(initialValues, validateEditProfileForm);
  const usernameStatus = useUsernameAvailability(values.username, user.username);
  const [avatarFile, setAvatarFile] = useState(null);
  const [pendingLeave, setPendingLeave] = useState(null);
  const savedRef = useRef(false);

  const changes = diffChanges(initialValues, values, EDITABLE_PROFILE_FIELDS);
  const isDirty = Object.keys(changes).length > 0 || Boolean(avatarFile);

  // Ask before leaving with unsaved edits (back button, swipe or hardware back).
  useEffect(
    () =>
      navigation.addListener('beforeRemove', (event) => {
        if (!isDirty || savedRef.current) return;
        event.preventDefault();
        setPendingLeave(event.data.action);
      }),
    [navigation, isDirty],
  );

  const save = handleSubmit(async () => {
    if (Object.keys(changes).length > 0) await updateProfile(toProfilePayload(changes));
    if (avatarFile) await uploadAvatar(avatarFile);
    savedRef.current = true;
    showToast('Profile updated');
    navigation.goBack();
  });

  const canSave = isDirty && !isUsernameBlocked(usernameStatus);

  return (
    <Screen footer={<Button title="Save changes" onPress={save} loading={isSubmitting} disabled={!canSave} />}>
      <TopBar title="Edit profile" onBack={navigation.goBack} rightLabel="Save" onRightPress={save} rightDisabled={!canSave || isSubmitting} />
      <View style={styles.content}>
        <AvatarPicker uri={avatarFile?.uri ?? user.avatarUrl} name={values.fullName} size={96} onChange={setAvatarFile} />
        <ErrorBanner message={formError} />
        <ProfileBasicsFields values={values} errors={errors} setValue={setValue} usernameStatus={usernameStatus} />
        <TextField
          label="Bio"
          placeholder="Tell players about your game"
          multiline
          maxLength={BIO_MAX_LENGTH}
          value={values.bio}
          onChangeText={(text) => setValue('bio', text)}
          helper={`${values.bio.length}/${BIO_MAX_LENGTH}`}
          error={errors.bio}
        />
        <SportChipsEditor sports={values.sports} onChange={(sports) => setValue('sports', sports)} error={errors.sports} />
        <AppText variant="caption" color="muted">
          Availability and search radius were set during profile setup.
        </AppText>
      </View>
      <ConfirmDialog
        visible={Boolean(pendingLeave)}
        title="Discard changes?"
        message="Your edits will be lost."
        confirmLabel="Discard"
        cancelLabel="Keep editing"
        destructive
        onCancel={() => setPendingLeave(null)}
        onConfirm={() => {
          const action = pendingLeave;
          setPendingLeave(null);
          savedRef.current = true;
          navigation.dispatch(action);
        }}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { gap: spacing.md, marginTop: spacing.sm },
});
