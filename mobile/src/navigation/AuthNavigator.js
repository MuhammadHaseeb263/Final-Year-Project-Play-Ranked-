import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ROUTES } from './routes';
import { stackScreenOptions } from './theme';
import OnboardingScreen from '../features/auth/screens/OnboardingScreen';
import WelcomeScreen from '../features/auth/screens/WelcomeScreen';
import RoleSelectScreen from '../features/auth/screens/RoleSelectScreen';
import SignUpScreen from '../features/auth/screens/SignUpScreen';
import LoginScreen from '../features/auth/screens/LoginScreen';
import ForgotPasswordScreen from '../features/auth/screens/ForgotPasswordScreen';
import VerifyOtpScreen from '../features/auth/screens/VerifyOtpScreen';
import ResetPasswordScreen from '../features/auth/screens/ResetPasswordScreen';

const Stack = createNativeStackNavigator();

/** Signed-out flow: S02 Onboarding (first launch only) -> S03 Welcome -> sign up / login / reset. */
export default function AuthNavigator({ showOnboarding }) {
  return (
    <Stack.Navigator
      initialRouteName={showOnboarding ? ROUTES.ONBOARDING : ROUTES.WELCOME}
      screenOptions={stackScreenOptions}
    >
      <Stack.Screen name={ROUTES.ONBOARDING} component={OnboardingScreen} options={{ animation: 'fade' }} />
      <Stack.Screen name={ROUTES.WELCOME} component={WelcomeScreen} options={{ animation: 'fade' }} />
      <Stack.Screen name={ROUTES.ROLE_SELECT} component={RoleSelectScreen} />
      <Stack.Screen name={ROUTES.SIGN_UP} component={SignUpScreen} />
      <Stack.Screen name={ROUTES.LOGIN} component={LoginScreen} />
      <Stack.Screen name={ROUTES.FORGOT_PASSWORD} component={ForgotPasswordScreen} />
      <Stack.Screen name={ROUTES.VERIFY_OTP} component={VerifyOtpScreen} />
      <Stack.Screen name={ROUTES.RESET_PASSWORD} component={ResetPasswordScreen} />
    </Stack.Navigator>
  );
}
