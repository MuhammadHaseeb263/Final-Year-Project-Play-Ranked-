import ApiError from '../api/ApiError';
import { tokenStorage } from '../storage/tokenStorage';
import { normalizeEmail } from '../../utils/format';

/**
 * In-memory stand-in for the backend, used when EXPO_PUBLIC_USE_MOCK_API=true.
 * It has the same functions, responses and error codes as authApi/userApi, so screens
 * cannot tell the difference. Data resets when the app reloads.
 *
 * Demo account: ali.raza@gmail.com / Playranked@1   Demo OTP: 123456
 */
export const MOCK_OTP = '123456';
const NETWORK_DELAY_MS = 600;

const wait = (ms = NETWORK_DELAY_MS) => new Promise((resolve) => setTimeout(resolve, ms));
let nextId = 2;

const users = new Map([
  [
    'u1',
    {
      id: 'u1',
      fullName: 'Ali Raza',
      email: 'ali.raza@gmail.com',
      password: 'Playranked@1',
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
      searchRadiusKm: 10,
      venuePreferences: ['INDOOR'],
      location: { latitude: 31.5204, longitude: 74.3587, label: 'Gulberg, Lahore' },
      profileCompleted: true,
    },
  ],
]);
const resetTokens = new Map(); // resetToken -> userId

const toPublicUser = ({ password: _password, ...user }) => ({ ...user });
const findByEmail = (email) =>
  [...users.values()].find((user) => user.email === normalizeEmail(email));

function session(user) {
  return {
    user: toPublicUser(user),
    tokens: { accessToken: `mock-access.${user.id}`, refreshToken: `mock-refresh.${user.id}` },
  };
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
    searchRadiusKm: 10,
    venuePreferences: [],
    location: null,
    profileCompleted: false,
  };
  users.set(id, user);
  return user;
}

async function currentUser() {
  const { accessToken } = await tokenStorage.getTokens();
  const user = users.get(accessToken?.split('.')[1]);
  if (!user) throw new ApiError({ status: 401, code: 'UNAUTHORIZED', message: 'Please sign in again' });
  return user;
}

export const mockAuthApi = {
  async register({ fullName, email, password, role }) {
    await wait();
    if (findByEmail(email)) {
      throw new ApiError({
        status: 409,
        code: 'EMAIL_TAKEN',
        message: 'An account with this email already exists',
        details: [{ field: 'email', message: 'An account with this email already exists' }],
      });
    }
    return session(newUser({ fullName, email, role, authProvider: 'LOCAL', password }));
  },

  async login({ email, password }) {
    await wait();
    const user = findByEmail(email);
    if (!user || user.password !== password) {
      throw new ApiError({ status: 401, code: 'INVALID_CREDENTIALS', message: 'Incorrect email or password' });
    }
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
    if (!findByEmail(email)) {
      throw new ApiError({
        status: 404,
        code: 'EMAIL_NOT_FOUND',
        message: 'No account found with this email',
        details: [{ field: 'email', message: 'No account found with this email' }],
      });
    }
    console.warn(`[mock] Password reset OTP for ${email}: ${MOCK_OTP}`);
    return { message: 'Recovery code sent' };
  },

  async verifyResetOtp({ email, otp }) {
    await wait();
    const user = findByEmail(email);
    if (!user || otp !== MOCK_OTP) {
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

  async logout() {
    await wait(200);
    return { message: 'Logged out' };
  },
};

export const mockUserApi = {
  async getMe() {
    await wait(300);
    return toPublicUser(await currentUser());
  },

  async updateMe(changes) {
    await wait();
    const user = await currentUser();
    if (changes.username) {
      const taken = [...users.values()].some((other) => other.id !== user.id && other.username === changes.username);
      if (taken) {
        throw new ApiError({
          status: 409,
          code: 'USERNAME_TAKEN',
          message: 'This username is taken',
          details: [{ field: 'username', message: 'This username is taken' }],
        });
      }
    }
    Object.assign(user, changes);
    return toPublicUser(user);
  },

  async checkUsername(username) {
    await wait(300);
    const me = await currentUser();
    const available = ![...users.values()].some((user) => user.id !== me.id && user.username === username);
    return { available };
  },

  async uploadAvatar(file) {
    await wait();
    const user = await currentUser();
    user.avatarUrl = file.uri;
    return toPublicUser(user);
  },
};
