import { config } from '../config/env';
import { authApi } from './api/authApi';
import { userApi } from './api/userApi';
import { mockAuthApi, mockUserApi } from './mock/mockApi';
import { notifySessionExpired } from './api/httpClient';
import { withTokenRefresh } from './session/withTokenRefresh';

/**
 * The rest of the app imports authService and userService only.
 * Switching between the mock and the real backend is one setting: EXPO_PUBLIC_USE_MOCK_API.
 */
export const authService = config.useMockApi ? mockAuthApi : authApi;
// The real API refreshes expired tokens in httpClient; the mock gets the same rule from withTokenRefresh.
export const userService = config.useMockApi
  ? withTokenRefresh(mockUserApi, { refresh: mockAuthApi.refresh, onExpired: notifySessionExpired })
  : userApi;

export { default as ApiError } from './api/ApiError';
export { tokenStorage } from './storage/tokenStorage';
export { appStorage } from './storage/appStorage';
