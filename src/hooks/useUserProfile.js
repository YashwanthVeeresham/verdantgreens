import { useCallback, useEffect, useState } from 'react';
import { DEFAULT_PROFILE, PROFILE_STORAGE_KEY } from '../constants/config';

const readStoredProfile = () => {
  try {
    const saved = localStorage.getItem(PROFILE_STORAGE_KEY);
    if (saved) return JSON.parse(saved);
  } catch {
    // Invalid or unavailable local data falls back to the guest profile.
  }
  return DEFAULT_PROFILE;
};

export function useUserProfile() {
  const [profile, setProfile] = useState(readStoredProfile);
  const [savedFeedback, setSavedFeedback] = useState(false);
  const [saveError, setSaveError] = useState(null);

  useEffect(() => {
    if (!savedFeedback) return undefined;
    const t = setTimeout(() => setSavedFeedback(false), 3000);
    return () => clearTimeout(t);
  }, [savedFeedback]);

  const updateProfile = useCallback((patch) => setProfile((prev) => ({ ...prev, ...patch })), []);

  const saveProfile = useCallback(() => {
    try {
      localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profile));
      setSaveError(null);
      setSavedFeedback(true);
      return true;
    } catch {
      setSavedFeedback(false);
      setSaveError('This browser could not save your profile. Your changes may not persist after reloading.');
      return false;
    }
  }, [profile]);

  const signOut = useCallback(() => {
    try {
      localStorage.removeItem(PROFILE_STORAGE_KEY);
    } catch {
      // Sign out must still clear the in-memory profile if storage is unavailable.
    }
    setProfile(DEFAULT_PROFILE);
  }, []);

  return { profile, updateProfile, saveProfile, savedFeedback, saveError, signOut };
}
