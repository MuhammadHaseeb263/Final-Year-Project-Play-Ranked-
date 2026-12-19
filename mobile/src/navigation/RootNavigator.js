import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useAuth } from '../context/AuthContext';
import { appStorage } from '../services';
import { config } from '../config/env';
import useMinimumDelay from '../hooks/useMinimumDelay';
import { ROLES } from '../constants/roles';
import { ROUTES } from './routes';
import { navigationTheme, stackScreenOptions } from './theme';
import SplashScreen from '../features/auth/screens/SplashScreen';
import AuthNavigator from './AuthNavigator';
import ProfileSetupNavigator from './ProfileSetupNavigator';
import PlayerTabsNavigator from './PlayerTabsNavigator';
import RoleHomeScreen from '../features/home/screens/RoleHomeScreen';

const Stack = createNativeStackNavigator();

/**
 * Chooses the whole app flow from the session (S01 Splash prototype):
 * signed out -> Auth · new player -> Profile setup · player -> Tabs · organiser/vendor -> their home.
 */
export default function RootNavigator() {
  const { status, user } = useAuth();
  const splashDone = useMinimumDelay(config.splashMinimumMs);
  const [showOnboarding, setShowOnboarding] = useState(null);

  // Re-read on every sign-out, so onboarding (S02) only ever shows on the very first launch.
  useEffect(() => {
    if (status === 'signedIn') return;
    appStorage.hasSeenOnboarding().then((seen) => setShowOnboarding(!seen));
  }, [status]);

  if (!splashDone || status === 'loading' || showOnboarding === null) return <SplashScreen />;

  return (
    <NavigationContainer theme={navigationTheme}>
      <Stack.Navigator screenOptions={{ ...stackScreenOptions, animation: 'fade' }}>
        {status !== 'signedIn' ? (
          <Stack.Screen name="Auth">{() => <AuthNavigator showOnboarding={showOnboarding} />}</Stack.Screen>
        ) : user.role !== ROLES.PLAYER ? (
          <Stack.Screen name={ROUTES.ROLE_HOME} component={RoleHomeScreen} />
        ) : !user.profileCompleted ? (
          <Stack.Screen name="ProfileSetup" component={ProfileSetupNavigator} />
        ) : (
          <Stack.Screen name="PlayerTabs" component={PlayerTabsNavigator} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
