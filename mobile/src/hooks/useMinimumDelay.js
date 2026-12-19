import { useEffect, useState } from 'react';

/** Returns true once `ms` milliseconds have passed (keeps the splash visible at least 2 s). */
export default function useMinimumDelay(ms) {
  const [elapsed, setElapsed] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setElapsed(true), ms);
    return () => clearTimeout(timer);
  }, [ms]);

  return elapsed;
}
