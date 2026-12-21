import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Button, Chip, ErrorBanner, Icon, Screen, TextField, TopBar } from '../../../components';
import AuthHeader from '../components/AuthHeader';
import useForm from '../../../hooks/useForm';
import { useToast } from '../../../context/ToastContext';
import { authService } from '../../../services';
import { compactErrors, validateEmail } from '../../../utils/validation';
import { normalizeEmail } from '../../../utils/format';
import { ROUTES } from '../../../navigation/routes';
import { colors, spacing } from '../../../theme';

const METHODS = { OTP: 'OTP', LINK: 'LINK' };
const validate = (values) => compactErrors({ email: validateEmail(values.email) });

/**
 * S07 Forgot Password (US-04 step 1). Registered email -> code or link is sent;
 * unregistered email -> "No account found with this email" (AC-04).
 */
export default function ForgotPasswordScreen({ navigation, route }) {
  const { showToast } = useToast();
  const { values, errors, formError, isSubmitting, field, setValue, handleSubmit } = useForm(
    { email: route.params?.email ?? '', method: METHODS.OTP },
    validate,
  );

  const submit = handleSubmit(async ({ email, method }) => {
    const normalizedEmail = normalizeEmail(email);
    await authService.requestPasswordReset({ email: normalizedEmail, method });
    if (method === METHODS.OTP) {
      navigation.navigate(ROUTES.VERIFY_OTP, { email: normalizedEmail });
    } else {
      showToast('Reset link sent. Check your inbox.');
      navigation.navigate(ROUTES.LOGIN);
    }
  });

  return (
    <Screen footer={<Button title="Send" onPress={submit} loading={isSubmitting} />}>
      <TopBar onBack={navigation.goBack} />
      <AuthHeader title="Reset your password" subtitle="Enter your registered email and we'll send a code or link.">
        <View style={styles.illustration}>
          <Icon name="lock-closed-outline" size={40} color={colors.lime} />
          <View style={styles.envelope}>
            <Icon name="mail" size={22} color={colors.onLime} />
          </View>
        </View>
      </AuthHeader>
      <View style={styles.form}>
        <ErrorBanner message={formError} />
        <TextField
          label="Email"
          placeholder="ali.raza@gmail.com"
          leftIcon="mail-outline"
          keyboardType="email-address"
          autoCapitalize="none"
          value={values.email}
          onChangeText={field('email')}
          onSubmitEditing={submit}
          error={errors.email}
        />
        <View style={styles.chips}>
          <Chip label="Send OTP code" icon="keypad-outline" selected={values.method === METHODS.OTP} onPress={() => setValue('method', METHODS.OTP)} />
          <Chip label="Send reset link" icon="link-outline" selected={values.method === METHODS.LINK} onPress={() => setValue('method', METHODS.LINK)} />
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  illustration: {
    width: 96,
    height: 96,
    borderRadius: 28,
    backgroundColor: colors.surface1,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
  },
  envelope: {
    position: 'absolute',
    right: -8,
    bottom: -8,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.lime,
    alignItems: 'center',
    justifyContent: 'center',
  },
  form: { gap: spacing.md },
  chips: { flexDirection: 'row', gap: spacing.xs, flexWrap: 'wrap' },
});
