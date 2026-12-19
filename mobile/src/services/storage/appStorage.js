import AsyncStorage from '@react-native-async-storage/async-storage';

/** Non-secret app flags (e.g. whether onboarding was already shown). */
const ONBOARDING_SEEN_KEY = 'playranked.onboardingSeen';

export const appStorage = {
  async hasSeenOnboarding() {
    return (await AsyncStorage.getItem(ONBOARDING_SEEN_KEY)) === 'true';
  },
  async markOnboardingSeen() {
    await AsyncStorage.setItem(ONBOARDING_SEEN_KEY, 'true');
  },
};
