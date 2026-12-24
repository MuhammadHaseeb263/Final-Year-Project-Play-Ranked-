import { tokenStorage } from '../storage/tokenStorage';

/**
 * Wraps an API object so that a call failing with TOKEN_EXPIRED renews the tokens once
 * and is tried again — the same rule httpClient applies to the real backend (SCRUM-27).
 * If renewing fails, the tokens are cleared and onExpired() signs the user out.
 */
export function withTokenRefresh(api, { refresh, onExpired }) {
  const isExpired = (error) => error?.status === 401 && error.code === 'TOKEN_EXPIRED';

  const renew = async () => {
    const { refreshToken } = await tokenStorage.getTokens();
    const { tokens } = await refresh({ refreshToken });
    await tokenStorage.saveTokens(tokens);
  };

  return Object.fromEntries(
    Object.entries(api).map(([name, call]) => [
      name,
      async (...args) => {
        try {
          return await call(...args);
        } catch (error) {
          if (!isExpired(error)) throw error;
          try {
            await renew();
          } catch {
            await tokenStorage.clear();
            onExpired();
            throw error;
          }
          return call(...args);
        }
      },
    ]),
  );
}
