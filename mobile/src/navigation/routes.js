/** Route names in one place, so a typo is a reference error instead of a silent bug. */
export const ROUTES = {
  // Auth stack (S02-S09)
  ONBOARDING: 'Onboarding',
  WELCOME: 'Welcome',
  ROLE_SELECT: 'RoleSelect',
  SIGN_UP: 'SignUp',
  LOGIN: 'Login',
  FORGOT_PASSWORD: 'ForgotPassword',
  VERIFY_OTP: 'VerifyOtp',
  RESET_PASSWORD: 'ResetPassword',

  // Profile setup stack (S10-S12)
  PROFILE_BASICS: 'ProfileBasics',
  PROFILE_SPORTS: 'ProfileSports',
  PROFILE_AVAILABILITY: 'ProfileAvailability',

  // Player tabs
  HOME: 'Home',
  MATCHES: 'Matches',
  PLAY: 'Play',
  TOURNAMENTS: 'Tournaments',
  PROFILE_TAB: 'ProfileTab',
  MY_PROFILE: 'MyProfile',
  EDIT_PROFILE: 'EditProfile',

  // Other roles
  ROLE_HOME: 'RoleHome',
};
