import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ROUTES } from './routes';
import { stackScreenOptions } from './theme';
import { ProfileDraftProvider } from '../features/profile/ProfileDraftContext';
import ProfileBasicsScreen from '../features/profile/screens/ProfileBasicsScreen';
import ProfileSportsScreen from '../features/profile/screens/ProfileSportsScreen';
import ProfileAvailabilityScreen from '../features/profile/screens/ProfileAvailabilityScreen';

const Stack = createNativeStackNavigator();

/** New players complete S10 -> S11 -> S12 before reaching Home. The draft is shared by context. */
export default function ProfileSetupNavigator() {
  return (
    <ProfileDraftProvider>
      <Stack.Navigator screenOptions={stackScreenOptions}>
        <Stack.Screen name={ROUTES.PROFILE_BASICS} component={ProfileBasicsScreen} />
        <Stack.Screen name={ROUTES.PROFILE_SPORTS} component={ProfileSportsScreen} />
        <Stack.Screen name={ROUTES.PROFILE_AVAILABILITY} component={ProfileAvailabilityScreen} />
      </Stack.Navigator>
    </ProfileDraftProvider>
  );
}
