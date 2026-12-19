import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ROUTES } from './routes';
import { stackScreenOptions } from './theme';
import PlayerTabBar from './PlayerTabBar';
import HomeScreen from '../features/home/screens/HomeScreen';
import ComingSoonScreen from '../features/home/screens/ComingSoonScreen';
import MyProfileScreen from '../features/profile/screens/MyProfileScreen';
import EditProfileScreen from '../features/profile/screens/EditProfileScreen';

const Tab = createBottomTabNavigator();
const ProfileStack = createNativeStackNavigator();

/** S45 My Profile -> S46 Edit Profile live in their own stack inside the Profile tab. */
function ProfileStackNavigator() {
  return (
    <ProfileStack.Navigator screenOptions={stackScreenOptions}>
      <ProfileStack.Screen name={ROUTES.MY_PROFILE} component={MyProfileScreen} />
      <ProfileStack.Screen name={ROUTES.EDIT_PROFILE} component={EditProfileScreen} />
    </ProfileStack.Navigator>
  );
}

/** Matches, Play and Tournaments belong to later epics (EP-02, EP-07); they show a placeholder. */
const comingSoon = (title, epic) => ({ title, epic });

export default function PlayerTabsNavigator() {
  return (
    <Tab.Navigator screenOptions={{ headerShown: false }} tabBar={(props) => <PlayerTabBar {...props} />}>
      <Tab.Screen name={ROUTES.HOME} component={HomeScreen} />
      <Tab.Screen name={ROUTES.MATCHES} component={ComingSoonScreen} initialParams={comingSoon('Matches', 'EP-02 Matchmaking & Scheduling')} />
      <Tab.Screen name={ROUTES.PLAY} component={ComingSoonScreen} initialParams={comingSoon('Find a match', 'EP-02 Matchmaking & Scheduling')} />
      <Tab.Screen name={ROUTES.TOURNAMENTS} component={ComingSoonScreen} initialParams={comingSoon('Tournaments', 'EP-07 Tournament Management')} />
      <Tab.Screen name={ROUTES.PROFILE_TAB} component={ProfileStackNavigator} />
    </Tab.Navigator>
  );
}
