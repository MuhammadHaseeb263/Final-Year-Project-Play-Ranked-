import React, { useRef } from 'react';
import { StyleSheet, View } from 'react-native';
import {
  AppText,
  Button,
  Checkbox,
  DividerText,
  ErrorBanner,
  PasswordField,
  PasswordStrength,
  Screen,
  TextField,
  TopBar,
} from '../../../components';
import AuthHeader from '../components/AuthHeader';
import FooterLink from '../components/FooterLink';
import GoogleSignInButton from '../components/GoogleSignInButton';
import useForm from '../../../hooks/useForm';
import { useAuth } from '../../../context/AuthContext';
import { useToast } from '../../../context/ToastContext';
import { validateSignUpForm } from '../../../utils/validation';
import { normalizeEmail } from '../../../utils/format';
import { getRoleOption, ROLES } from '../../../constants/roles';
import { ROUTES } from '../../../navigation/routes';
import { radius, spacing } from '../../../theme';

const INITIAL_VALUES = { fullName: '', email: '', password: '', confirmPassword: '', acceptedTerms: false };

/**
 * S05 Sign Up (US-01). Valid details create one account and show "Account created";
 * invalid details are marked under the field and no account is created (AC-01).
 */
export default function SignUpScreen({ navigation, route }) {
  const role = route.params?.role ?? ROLES.PLAYER;
  const roleOption = getRoleOption(role);
  const { register } = useAuth();
  const { showToast } = useToast();
  const { values, errors, formError, isSubmitting, field, setValue, handleSubmit } = useForm(INITIAL_VALUES, validateSignUpForm);

  const emailRef = useRef(null);
  const passwordRef = useRef(null);
  const confirmRef = useRef(null);

  const submit = handleSubmit(async ({ fullName, email, password }) => {
    await register({ fullName: fullName.trim(), email: normalizeEmail(email), password, role });
    showToast('Account created');
    // RootNavigator now switches to profile setup (player) or the role home (organiser / vendor).
  });

  return (
    <Screen>
      <TopBar onBack={navigation.goBack} />
      <AuthHeader title="Create your account">
        <View style={[styles.roleChip, { borderColor: roleOption.accent }]}>
          <AppText variant="label" color={roleOption.accent}>
            Signing up as {roleOption.title}
          </AppText>
        </View>
      </AuthHeader>

      <View style={styles.form}>
        <ErrorBanner message={formError} />
        <TextField
          label="Full name"
          placeholder="Ali Raza"
          leftIcon="person-outline"
          autoCapitalize="words"
          textContentType="name"
          returnKeyType="next"
          value={values.fullName}
          onChangeText={field('fullName')}
          onSubmitEditing={() => emailRef.current?.focus()}
          error={errors.fullName}
        />
        <TextField
          ref={emailRef}
          label="Email"
          placeholder="ali.raza@gmail.com"
          leftIcon="mail-outline"
          keyboardType="email-address"
          autoCapitalize="none"
          textContentType="emailAddress"
          returnKeyType="next"
          value={values.email}
          onChangeText={field('email')}
          onSubmitEditing={() => passwordRef.current?.focus()}
          error={errors.email}
        />
        <View>
          <PasswordField
            ref={passwordRef}
            label="Password"
            placeholder="Create a strong password"
            textContentType="newPassword"
            returnKeyType="next"
            value={values.password}
            onChangeText={field('password')}
            onSubmitEditing={() => confirmRef.current?.focus()}
            error={errors.password}
          />
          <PasswordStrength password={values.password} />
        </View>
        <PasswordField
          ref={confirmRef}
          label="Confirm password"
          placeholder="Type it again"
          textContentType="newPassword"
          returnKeyType="done"
          value={values.confirmPassword}
          onChangeText={field('confirmPassword')}
          onSubmitEditing={submit}
          error={errors.confirmPassword}
        />
        <Checkbox
          checked={values.acceptedTerms}
          onChange={(checked) => setValue('acceptedTerms', checked)}
          label="I agree to the Terms & Privacy Policy"
          error={errors.acceptedTerms}
        />
        <Button title="Create Account" onPress={submit} loading={isSubmitting} />
        <DividerText />
        <GoogleSignInButton role={role} disabled={isSubmitting} />
        <FooterLink text="Already have an account?" linkText="Log in" onPress={() => navigation.navigate(ROUTES.LOGIN)} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  form: { gap: spacing.md },
  roleChip: {
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.sm,
    paddingVertical: 6,
    marginBottom: spacing.xs,
  },
});
