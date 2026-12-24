import { httpClient } from './httpClient';

/**
 * Auth endpoints (backend module: src/modules/auth). Every function returns plain data.
 * Session responses look like { user, tokens: { accessToken, refreshToken } }.
 */
export const authApi = {
  /** US-01 */
  register: (payload) => httpClient.post('/auth/register', payload).then((r) => r.data),

  /** US-03 */
  login: (credentials) => httpClient.post('/auth/login', credentials).then((r) => r.data),

  /** US-02: idToken from Google, role only matters when the account is new. */
  googleSignIn: ({ idToken, role }) =>
    httpClient.post('/auth/google', { idToken, role }).then((r) => r.data),

  /** US-04 step 1: method is "OTP" or "LINK". */
  requestPasswordReset: ({ email, method }) =>
    httpClient.post('/auth/password/forgot', { email, method }).then((r) => r.data),

  /** US-04 step 2: returns { resetToken }. */
  verifyResetOtp: ({ email, otp }) =>
    httpClient.post('/auth/password/verify-otp', { email, otp }).then((r) => r.data),

  /** US-04 step 3 */
  resetPassword: ({ resetToken, password }) =>
    httpClient.post('/auth/password/reset', { resetToken, password }).then((r) => r.data),

  /** SCRUM-27: renews the token pair (httpClient calls it on a 401). */
  refresh: ({ refreshToken }) => httpClient.post('/auth/refresh', { refreshToken }).then((r) => r.data),

  logout: (refreshToken) => httpClient.post('/auth/logout', { refreshToken }).then((r) => r.data),
};
