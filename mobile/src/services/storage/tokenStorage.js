import { Platform } from 'react-native';
import * as SecureStore from 'expo-secure-store';

/**
 * Stores the JWT pair. Uses the device keychain (SecureStore) on iOS/Android.
 * SecureStore does not exist on web, so the web preview falls back to localStorage.
 */
const ACCESS_KEY = 'playranked.accessToken';
const REFRESH_KEY = 'playranked.refreshToken';

const isWeb = Platform.OS === 'web';

const storage = {
  get: (key) => (isWeb ? Promise.resolve(globalThis.localStorage?.getItem(key) ?? null) : SecureStore.getItemAsync(key)),
  set: (key, value) => (isWeb ? Promise.resolve(globalThis.localStorage?.setItem(key, value)) : SecureStore.setItemAsync(key, value)),
  remove: (key) => (isWeb ? Promise.resolve(globalThis.localStorage?.removeItem(key)) : SecureStore.deleteItemAsync(key)),
};

export const tokenStorage = {
  async getTokens() {
    const [accessToken, refreshToken] = await Promise.all([storage.get(ACCESS_KEY), storage.get(REFRESH_KEY)]);
    return { accessToken, refreshToken };
  },
  async saveTokens({ accessToken, refreshToken }) {
    await Promise.all([storage.set(ACCESS_KEY, accessToken), storage.set(REFRESH_KEY, refreshToken)]);
  },
  async clear() {
    await Promise.all([storage.remove(ACCESS_KEY), storage.remove(REFRESH_KEY)]);
  },
};
