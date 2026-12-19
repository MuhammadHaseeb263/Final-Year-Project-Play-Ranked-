import { useEffect, useState } from 'react';
import { userService } from '../../../services';
import { validateUsername } from '../../../utils/validation';

const DEBOUNCE_MS = 500;

/**
 * Checks a username with the server 0.5 s after the user stops typing.
 * status: 'idle' | 'checking' | 'available' | 'taken'. `currentUsername` counts as available.
 */
export default function useUsernameAvailability(username, currentUsername = '') {
  const [status, setStatus] = useState('idle');

  useEffect(() => {
    if (validateUsername(username) || username === currentUsername) {
      setStatus(username && username === currentUsername ? 'available' : 'idle');
      return undefined;
    }
    let cancelled = false;
    setStatus('checking');
    const timer = setTimeout(async () => {
      try {
        const { available } = await userService.checkUsername(username);
        if (!cancelled) setStatus(available ? 'available' : 'taken');
      } catch {
        if (!cancelled) setStatus('idle');
      }
    }, DEBOUNCE_MS);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [username, currentUsername]);

  return status;
}

/** True while the username cannot be saved yet (taken, or still being checked). */
export const isUsernameBlocked = (status) => status === 'taken' || status === 'checking';
