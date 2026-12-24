/** The mock API reads time from here, so tests can move the clock forward. */
export const clock = { now: () => Date.now() };
