import React from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { Icon, SegmentedControl, SelectField, TextField } from '../../../components';
import { CITIES, GENDERS } from '../../../constants/profile';
import { formatDateInput } from '../../../utils/profile';
import { USERNAME_STATUS } from '../hooks/useUsernameAvailability';
import { colors, spacing } from '../../../theme';

const STATUS_ICON = {
  [USERNAME_STATUS.CHECKING]: <ActivityIndicator size="small" color={colors.textMuted} />,
  [USERNAME_STATUS.AVAILABLE]: <Icon name="checkmark-circle" size={20} color={colors.success} />,
  [USERNAME_STATUS.TAKEN]: <Icon name="close-circle" size={20} color={colors.error} />,
};

/**
 * Name, username (live availability tick), date of birth, gender and city.
 * Shared by S10 Profile Setup and S46 Edit Profile. The parent owns usernameStatus
 * (from useUsernameAvailability) so it can block saving while a name is taken.
 */
export default function ProfileBasicsFields({ values, errors, setValue, usernameStatus }) {
  const usernameError = errors.username || (usernameStatus === USERNAME_STATUS.TAKEN ? 'This username is taken' : '');

  return (
    <View style={styles.fields}>
      <TextField
        label="Display name"
        placeholder="Ali Raza"
        leftIcon="person-outline"
        autoCapitalize="words"
        value={values.fullName}
        onChangeText={(text) => setValue('fullName', text)}
        error={errors.fullName}
      />
      <TextField
        label="Username"
        placeholder="ali.raza"
        prefix="@"
        autoCapitalize="none"
        autoCorrect={false}
        value={values.username}
        onChangeText={(text) => setValue('username', text.toLowerCase().replace(/\s/g, ''))}
        rightElement={STATUS_ICON[usernameStatus]}
        helper={usernameStatus === USERNAME_STATUS.AVAILABLE ? 'Username is available' : undefined}
        error={usernameError}
      />
      <TextField
        label="Date of birth"
        placeholder="DD/MM/YYYY"
        leftIcon="calendar-outline"
        keyboardType="number-pad"
        maxLength={10}
        value={values.dateOfBirth}
        onChangeText={(text) => setValue('dateOfBirth', formatDateInput(text))}
        error={errors.dateOfBirth}
      />
      <SegmentedControl label="Gender" options={GENDERS} value={values.gender} onChange={(gender) => setValue('gender', gender)} error={errors.gender} />
      <SelectField label="City" placeholder="Choose your area" value={values.city} options={CITIES} onChange={(city) => setValue('city', city)} error={errors.city} />
    </View>
  );
}

const styles = StyleSheet.create({
  fields: { gap: spacing.md },
});
