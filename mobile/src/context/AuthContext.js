import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { authService, tokenStorage, userService } from '../services';
import { setSessionExpiredHandler } from '../services/api/httpClient';

/**
 * Holds the signed-in user and every action that changes the session.
 * status: 'loading' (checking stored tokens) | 'signedOut' | 'signedIn'
 */
const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [status, setStatus] = useState('loading');
  const [user, setUser] = useState(null);

  const endSession = useCallback(async () => {
    await tokenStorage.clear();
    setUser(null);
    setStatus('signedOut');
  }, []);

  const startSession = useCallback(async ({ user: sessionUser, tokens }) => {
    await tokenStorage.saveTokens(tokens);
    setUser(sessionUser);
    setStatus('signedIn');
    return sessionUser;
  }, []);

  // Restore an existing session when the app opens (S01 Splash decides where to go).
  useEffect(() => {
    setSessionExpiredHandler(endSession);
    (async () => {
      const { accessToken } = await tokenStorage.getTokens();
      if (!accessToken) return setStatus('signedOut');
      try {
        setUser(await userService.getMe());
        setStatus('signedIn');
      } catch {
        await endSession();
      }
    })();
  }, [endSession]);

  const register = useCallback((payload) => authService.register(payload).then(startSession), [startSession]);
  const login = useCallback((credentials) => authService.login(credentials).then(startSession), [startSession]);
  const googleSignIn = useCallback((params) => authService.googleSignIn(params).then(startSession), [startSession]);

  const logout = useCallback(async () => {
    const { refreshToken } = await tokenStorage.getTokens();
    try {
      await authService.logout(refreshToken);
    } finally {
      await endSession();
    }
  }, [endSession]);

  const updateProfile = useCallback(async (changes) => {
    const updated = await userService.updateMe(changes);
    setUser(updated);
    return updated;
  }, []);

  const uploadAvatar = useCallback(async (file) => {
    const updated = await userService.uploadAvatar(file);
    setUser(updated);
    return updated;
  }, []);

  /** Replaces the cached user (e.g. after profile setup finishes its success animation). */
  const applyUser = useCallback((nextUser) => setUser(nextUser), []);

  const value = useMemo(
    () => ({ status, user, register, login, googleSignIn, logout, updateProfile, uploadAvatar, applyUser }),
    [status, user, register, login, googleSignIn, logout, updateProfile, uploadAvatar, applyUser],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used inside <AuthProvider>');
  return context;
}
