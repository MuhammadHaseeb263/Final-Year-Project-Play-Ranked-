import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { suggestUsername } from '../../utils/format';
import { SEARCH_RADIUS } from '../../constants/profile';

/**
 * Collects answers across the 3 profile-setup steps (S10-S12) so nothing is saved
 * until the player taps "Finish Setup".
 */
const ProfileDraftContext = createContext(null);

export function ProfileDraftProvider({ children }) {
  const { user } = useAuth();
  const [draft, setDraft] = useState(() => ({
    fullName: user?.fullName ?? '',
    username: suggestUsername(user?.fullName),
    dateOfBirth: '',
    gender: '',
    city: '',
    avatarFile: null,
    sports: [],
    availability: {},
    searchRadiusKm: SEARCH_RADIUS.default,
    venuePreferences: [],
    location: null,
  }));

  const updateDraft = useCallback((changes) => setDraft((current) => ({ ...current, ...changes })), []);
  const value = useMemo(() => ({ draft, updateDraft }), [draft, updateDraft]);

  return <ProfileDraftContext.Provider value={value}>{children}</ProfileDraftContext.Provider>;
}

export function useProfileDraft() {
  const context = useContext(ProfileDraftContext);
  if (!context) throw new Error('useProfileDraft must be used inside <ProfileDraftProvider>');
  return context;
}
