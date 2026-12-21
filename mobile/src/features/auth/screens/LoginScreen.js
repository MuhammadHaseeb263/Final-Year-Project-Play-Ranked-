import React, { useRef } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { AppText, Button, DividerText, ErrorBanner, PasswordField, Screen, TextField, TopBar } from '../../../components';
import AuthHeader from '../components/AuthHeader';
import FooterLink from '../components/FooterLink';
import GoogleSignInButton from '../components/GoogleSignInButton';
import useForm from '../../../hooks/useForm';
import { useAuth } from '../../../context/AuthContext';
import { validateLoginForm } from '../../../utils/validation';
import { normalizeEmail } from '../../../utils/format';
import { ROUTES } from '../../../navigation/routes';
import { config } from '../../../config/env';
import { spacing } from '../../../theme';

/**
 * S06 Login (US-03). Valid credentials open the account; wrong credentials show the red
 * "Incorrect email or password" banner with a shake and grant no access (AC-03).
 */
export default function LoginScreen({ navigation }) {
  const { login } = useAuth();
  const { values, errors, formError, isSubmitting, field, handleSubmit } = useForm({ email: '', password: '' }, validateLoginForm);
  const passwordRef = useRef(null);

  const submit = handleSubmit(({ email, password }) => login({ email: normalizeEmail(email), password }));

  return (
    <Screen>
      <TopBar onBack={navigation.goBack} />
      <AuthHeader title="Welcome back" subtitle="Log in to find your next match." />
      <View style={styles.form}>
        <ErrorBanner message={formError} />
        <TextField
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
        <PasswordField
          ref={passwordRef}
          label="Password"
          placeholder="Your password"
          returnKeyType="done"
          value={values.password}
          onChangeText={field('password')}
          onSubmitEditing={submit}
          error={errors.password}
        />
        <Pressable onPress={() => navigation.navigate(ROUTES.FORGOT_PASSWORD, { email: values.email })} style={styles.forgot} hitSlop={8}>
          <AppText variant="bodyMedium" color="lime">
            Forgot password?
          </AppText>
        </Pressable>
        <Button title="Log In" onPress={submit} loading={isSubmitting} />
        <DividerText />
        <GoogleSignInButton disabled={isSubmitting} />
        <FooterLink text="New here?" linkText="Create account" onPress={() => navigation.navigate(ROUTES.ROLE_SELECT)} />
        {config.useMockApi && (
          <AppText variant="caption" color="muted" align="center">
            Demo account: ali.raza@gmail.com · Playranked@1
          </AppText>
        )}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  form: { gap: spacing.md },
  forgot: { alignSelf: 'flex-end', marginTop: -spacing.xs },
});
