import { useEffect, useState } from 'react';
import { userService } from '../../../services';
import { validateUsername } from '../../../utils/validation';

const DEBOUNCE_MS = 500;

export const USERNAME_STATUS = { IDLE: 'idle', CHECKING: 'checking', AVAILABLE: 'available', TAKEN: 'taken' };

/**
 * Checks a username with the server 0.5 s after the user stops typing.
 * Returns one of USERNAME_STATUS. `currentUsername` counts as available.
 */
export default function useUsernameAvailability(username, currentUsername = '') {
  const [status, setStatus] = useState(USERNAME_STATUS.IDLE);

  useEffect(() => {
    if (validateUsername(username) || username === currentUsername) {
      setStatus(username && username === currentUsername ? USERNAME_STATUS.AVAILABLE : USERNAME_STATUS.IDLE);
      return undefined;
    }
    let cancelled = false;
    setStatus(USERNAME_STATUS.CHECKING);
    const timer = setTimeout(async () => {
      try {
        const { available } = await userService.checkUsername(username);
        if (!cancelled) setStatus(available ? USERNAME_STATUS.AVAILABLE : USERNAME_STATUS.TAKEN);
      } catch {
        if (!cancelled) setStatus(USERNAME_STATUS.IDLE);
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
export const isUsernameBlocked = (status) => status === USERNAME_STATUS.TAKEN || status === USERNAME_STATUS.CHECKING;
