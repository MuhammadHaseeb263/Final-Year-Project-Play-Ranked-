/**
 * Runtime configuration read from EXPO_PUBLIC_* variables (see .env.example).
 * Keep every environment-dependent value here so nothing else reads process.env.
 */
export const config = {
  apiUrl: process.env.EXPO_PUBLIC_API_URL ?? 'http://localhost:5000/api/v1',
  useMockApi: (process.env.EXPO_PUBLIC_USE_MOCK_API ?? 'true') === 'true',
  google: {
    webClientId: process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID ?? '',
    androidClientId: process.env.EXPO_PUBLIC_GOOGLE_ANDROID_CLIENT_ID ?? '',
    iosClientId: process.env.EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID ?? '',
  },
  requestTimeoutMs: 15000,
  splashMinimumMs: 2000,
  otpLength: 6,
  otpResendSeconds: 45,
};

/** Google sign-in runs for real only when client IDs exist; otherwise the demo chooser is used. */
export const isGoogleConfigured = () =>
  Boolean(config.google.webClientId || config.google.androidClientId || config.google.iosClientId);
