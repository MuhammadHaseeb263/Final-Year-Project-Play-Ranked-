import ApiError from '../api/ApiError';
import { tokenStorage } from '../storage/tokenStorage';
import { normalizeEmail } from '../../utils/format';
import { SEARCH_RADIUS } from '../../constants/profile';
import { DEMO_ACCOUNT, DEMO_OTP } from '../../config/demo';
import { LOGIN_LOCKOUT, MINUTE_MS, SESSION } from '../../config/security';
import { clock } from './clock';
import { createLoginLockout } from './loginLockout';

/**
 * In-memory stand-in for the backend, used when EXPO_PUBLIC_USE_MOCK_API=true.
 * It has the same functions, responses and error codes as authApi/userApi, so screens
 * cannot tell the difference. Data resets when the app reloads.
 *
 * Demo account and OTP come from config/demo.js.
 */

/** Simulated network delays, so loading states can be seen in demos. */
const DELAY = { write: 600, read: 300, quick: 200 };

const wait = (ms = DELAY.write) => new Promise((resolve) => setTimeout(resolve, ms));
let nextId = 2;

const users = new Map([
  [
    'u1',
    {
      id: 'u1',
      fullName: 'Ali Raza',
      email: DEMO_ACCOUNT.email,
      password: DEMO_ACCOUNT.password,
      role: 'PLAYER',
      authProvider: 'LOCAL',
      username: 'ali.raza',
      dateOfBirth: '2002-04-21',
      gender: 'MALE',
      city: 'Gulberg, Lahore',
      bio: 'Weekend badminton and padel. Always up for a doubles match.',
      avatarUrl: null,
      sports: [
        { sportId: 'badminton', skillLevel: 'ADVANCED' },
        { sportId: 'padel', skillLevel: 'INTERMEDIATE' },
      ],
      availability: { sat: ['morning', 'evening'], sun: ['evening'] },
      searchRadiusKm: SEARCH_RADIUS.default,
      venuePreferences: ['INDOOR'],
      location: { latitude: 31.5204, longitude: 74.3587, label: 'Gulberg, Lahore' },
      profileCompleted: true,
    },
  ],
]);
const resetTokens = new Map(); // resetToken -> userId
const lockout = createLoginLockout({ maxAttempts: LOGIN_LOCKOUT.maxAttempts, lockMs: LOGIN_LOCKOUT.lockMinutes * MINUTE_MS, now: () => clock.now() });

const toPublicUser = ({ password: _password, ...user }) => ({ ...user });

/** An error tied to one form field, shown under that input (same shape as the backend). */
const fieldError = (status, code, field, message) =>
  new ApiError({ status, code, message, details: [{ field, message }] });

const isUsernameTaken = (username, exceptUserId) =>
  [...users.values()].some((other) => other.id !== exceptUserId && other.username === username);
const findByEmail = (email) =>
  [...users.values()].find((user) => user.email === normalizeEmail(email));

/** Access tokens carry their expiry time: "mock-access.<userId>.<expiresAtMs>". */
const issueTokens = (user) => ({
  accessToken: `mock-access.${user.id}.${clock.now() + SESSION.accessTokenMinutes * MINUTE_MS}`,
  refreshToken: `mock-refresh.${user.id}`,
});

function session(user) {
  return { user: toPublicUser(user), tokens: issueTokens(user) };
}

function newUser({ fullName, email, role, authProvider, password }) {
  const id = `u${nextId++}`;
  const user = {
    id,
    fullName: fullName.trim(),
    email: normalizeEmail(email),
    password,
    role,
    authProvider,
    username: '',
    dateOfBirth: null,
    gender: null,
    city: '',
    bio: '',
    avatarUrl: null,
    sports: [],
    availability: {},
    searchRadiusKm: SEARCH_RADIUS.default,
    venuePreferences: [],
    location: null,
    profileCompleted: false,
  };
  users.set(id, user);
  return user;
}

async function currentUser() {
  const { accessToken } = await tokenStorage.getTokens();
  const [, userId, expiresAt] = accessToken?.split('.') ?? [];
  const user = users.get(userId);
  if (!user) throw new ApiError({ status: 401, code: 'UNAUTHORIZED', message: 'Please sign in again' });
  if (!(Number(expiresAt) > clock.now())) throw new ApiError({ status: 401, code: 'TOKEN_EXPIRED', message: 'Your session expired' });
  return user;
}

export const mockAuthApi = {
  async register({ fullName, email, password, role }) {
    await wait();
    if (findByEmail(email)) throw fieldError(409, 'EMAIL_TAKEN', 'email', 'An account with this email already exists');
    return session(newUser({ fullName, email, role, authProvider: 'LOCAL', password }));
  },

  async login({ email, password }) {
    await wait();
    const key = normalizeEmail(email);
    const minutesLeft = lockout.minutesLocked(key);
    if (minutesLeft > 0) {
      throw new ApiError({ status: 429, code: 'ACCOUNT_LOCKED', message: `Too many attempts. Try again in ${minutesLeft} minutes.` });
    }
    const user = findByEmail(email);
    if (!user || user.password !== password) {
      lockout.recordFailure(key);
      throw new ApiError({ status: 401, code: 'INVALID_CREDENTIALS', message: 'Incorrect email or password' });
    }
    lockout.reset(key);
    return session(user);
  },

  /** Demo token format: "demo:<email>:<full name>" (sent by the demo Google chooser). */
  async googleSignIn({ idToken, role = 'PLAYER' }) {
    await wait();
    const [, email, fullName] = idToken.split(':');
    const existing = findByEmail(email);
    if (existing) return { ...session(existing), isNewUser: false };
    return { ...session(newUser({ fullName, email, role, authProvider: 'GOOGLE', password: null })), isNewUser: true };
  },

  async requestPasswordReset({ email }) {
    await wait();
    if (!findByEmail(email)) throw fieldError(404, 'EMAIL_NOT_FOUND', 'email', 'No account found with this email');
    console.warn(`[mock] Password reset OTP for ${email}: ${DEMO_OTP}`);
    return { message: 'Recovery code sent' };
  },

  async verifyResetOtp({ email, otp }) {
    await wait();
    const user = findByEmail(email);
    if (!user || otp !== DEMO_OTP) {
      throw new ApiError({ status: 400, code: 'INVALID_OTP', message: 'Invalid or expired code' });
    }
    const resetToken = `mock-reset.${user.id}.${Date.now()}`;
    resetTokens.set(resetToken, user.id);
    return { resetToken };
  },

  async resetPassword({ resetToken, password }) {
    await wait();
    const user = users.get(resetTokens.get(resetToken));
    if (!user) throw new ApiError({ status: 400, code: 'INVALID_RESET_TOKEN', message: 'This reset session expired' });
    user.password = password;
    resetTokens.delete(resetToken);
    return { message: 'Password updated' };
  },

  /** Renews the token pair (the real API: POST /auth/refresh). */
  async refresh({ refreshToken }) {
    await wait(DELAY.quick);
    const user = users.get(refreshToken?.startsWith('mock-refresh.') ? refreshToken.split('.')[1] : undefined);
    if (!user) throw new ApiError({ status: 401, code: 'INVALID_REFRESH_TOKEN', message: 'Please sign in again' });
    return { tokens: issueTokens(user) };
  },

  async logout() {
    await wait(DELAY.quick);
    return { message: 'Logged out' };
  },
};

export const mockUserApi = {
  async getMe() {
    await wait(DELAY.read);
    return toPublicUser(await currentUser());
  },

  async updateMe(changes) {
    await wait();
    const user = await currentUser();
    if (changes.username && isUsernameTaken(changes.username, user.id)) {
      throw fieldError(409, 'USERNAME_TAKEN', 'username', 'This username is taken');
    }
    Object.assign(user, changes);
    return toPublicUser(user);
  },

  async checkUsername(username) {
    await wait(DELAY.read);
    const me = await currentUser();
    return { available: !isUsernameTaken(username, me.id) };
  },

  async uploadAvatar(file) {
    await wait();
    const user = await currentUser();
    user.avatarUrl = file.uri;
    return toPublicUser(user);
  },
};
