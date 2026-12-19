import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Button, ErrorBanner, PasswordField, PasswordStrength, Screen, SuccessOverlay, TopBar } from '../../../components';
import AuthHeader from '../components/AuthHeader';
import useForm from '../../../hooks/useForm';
import { authService } from '../../../services';
import { validateResetPasswordForm } from '../../../utils/validation';
import { ROUTES } from '../../../navigation/routes';
import { spacing } from '../../../theme';

/** S09 Reset Password (US-04 step 3): new password with strength meter, then the success overlay. */
export default function ResetPasswordScreen({ navigation, route }) {
  const { resetToken } = route.params;
  const [done, setDone] = useState(false);
  const { values, errors, formError, isSubmitting, field, handleSubmit } = useForm(
    { password: '', confirmPassword: '' },
    validateResetPasswordForm,
  );

  const submit = handleSubmit(async ({ password }) => {
    await authService.resetPassword({ resetToken, password });
    setDone(true);
  });

  const backToLogin = () => {
    setDone(false);
    navigation.reset({ index: 1, routes: [{ name: ROUTES.WELCOME }, { name: ROUTES.LOGIN }] });
  };

  return (
    <Screen footer={<Button title="Update Password" onPress={submit} loading={isSubmitting} />}>
      <TopBar onBack={navigation.goBack} />
      <AuthHeader title="Create new password" subtitle="Your new password must be different from the old one." />
      <View style={styles.form}>
        <ErrorBanner message={formError} />
        <View>
          <PasswordField label="New password" placeholder="Create a strong password" textContentType="newPassword" value={values.password} onChangeText={field('password')} error={errors.password} />
          <PasswordStrength password={values.password} />
        </View>
        <PasswordField label="Confirm password" placeholder="Type it again" textContentType="newPassword" value={values.confirmPassword} onChangeText={field('confirmPassword')} onSubmitEditing={submit} error={errors.confirmPassword} />
      </View>
      <SuccessOverlay
        visible={done}
        title="Password updated"
        message="You can now log in with your new password."
        actionLabel="Back to Login"
        onAction={backToLogin}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  form: { gap: spacing.md },
});
