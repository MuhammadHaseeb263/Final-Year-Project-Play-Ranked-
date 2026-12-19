import { useCallback, useEffect, useState } from 'react';

/** Counts down once per second. Used by the OTP "Resend code in 00:45" timer (S08). */
export default function useCountdown(initialSeconds) {
  const [remaining, setRemaining] = useState(initialSeconds);

  useEffect(() => {
    if (remaining <= 0) return undefined;
    const timer = setTimeout(() => setRemaining((seconds) => seconds - 1), 1000);
    return () => clearTimeout(timer);
  }, [remaining]);

  const restart = useCallback(() => setRemaining(initialSeconds), [initialSeconds]);

  return { remaining, isDone: remaining <= 0, restart };
}
