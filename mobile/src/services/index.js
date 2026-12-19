import { config } from '../config/env';
import { authApi } from './api/authApi';
import { userApi } from './api/userApi';
import { mockAuthApi, mockUserApi } from './mock/mockApi';

/**
 * The rest of the app imports authService and userService only.
 * Switching between the mock and the real backend is one setting: EXPO_PUBLIC_USE_MOCK_API.
 */
export const authService = config.useMockApi ? mockAuthApi : authApi;
export const userService = config.useMockApi ? mockUserApi : userApi;

export { default as ApiError } from './api/ApiError';
export { tokenStorage } from './storage/tokenStorage';
export { appStorage } from './storage/appStorage';
