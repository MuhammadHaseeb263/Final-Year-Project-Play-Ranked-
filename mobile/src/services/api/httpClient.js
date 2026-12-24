import axios from 'axios';
import { config } from '../../config/env';
import { tokenStorage } from '../storage/tokenStorage';
import ApiError from './ApiError';

/**
 * Axios instance for the PlayRanked REST API.
 * - Adds "Authorization: Bearer <accessToken>" to every request.
 * - On a 401, refreshes the token pair once and retries the original request.
 * - Converts every failure into an ApiError.
 */
export const httpClient = axios.create({
  baseURL: config.apiUrl,
  timeout: config.requestTimeoutMs,
  headers: { 'Content-Type': 'application/json' },
});

let onSessionExpired = () => {};
/** AuthContext registers a callback so an expired refresh token signs the user out. */
export const setSessionExpiredHandler = (handler) => {
  onSessionExpired = handler;
};
/** Lets the mock API's refresh wrapper sign the user out the same way. */
export const notifySessionExpired = () => onSessionExpired();

httpClient.interceptors.request.use(async (request) => {
  const { accessToken } = await tokenStorage.getTokens();
  if (accessToken) request.headers.Authorization = `Bearer ${accessToken}`;
  return request;
});

let refreshPromise = null;

async function refreshTokens() {
  const { refreshToken } = await tokenStorage.getTokens();
  if (!refreshToken) throw new Error('No refresh token');
  // A plain axios call, so this request does not loop through the interceptors.
  const { data } = await axios.post(`${config.apiUrl}/auth/refresh`, { refreshToken });
  await tokenStorage.saveTokens(data.tokens);
  return data.tokens.accessToken;
}

httpClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const original = error.config;
    const isAuthRoute = original?.url?.startsWith('/auth/');
    if (error.response?.status === 401 && original && !original._retried && !isAuthRoute) {
      original._retried = true;
      try {
        refreshPromise = refreshPromise ?? refreshTokens();
        const accessToken = await refreshPromise;
        original.headers.Authorization = `Bearer ${accessToken}`;
        return httpClient(original);
      } catch {
        await tokenStorage.clear();
        onSessionExpired();
      } finally {
        refreshPromise = null;
      }
    }
    throw ApiError.fromAxios(error);
  },
);
