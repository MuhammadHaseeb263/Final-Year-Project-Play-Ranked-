/** Pure helpers for profile forms (kept out of components so they can be unit-tested). */

/** Adds the item if it is missing, removes it if it is there (returns a new array). */
export const toggleInList = (list, item) => (list.includes(item) ? list.filter((value) => value !== item) : [...list, item]);

/**
 * Turns a weekly time slot on or off. Days with no slots are removed.
 * availability shape: { mon: ['morning', 'evening'], sat: ['night'] }
 */
export function toggleSlot(availability, dayKey, slotKey) {
  const slots = availability[dayKey] ?? [];
  const nextSlots = toggleInList(slots, slotKey);
  const next = { ...availability, [dayKey]: nextSlots };
  if (nextSlots.length === 0) delete next[dayKey];
  return next;
}

/** Formats typed digits as DD/MM/YYYY: "21042002" -> "21/04/2002". */
export function formatDateInput(text) {
  const digits = text.replace(/\D/g, '').slice(0, 8);
  return [digits.slice(0, 2), digits.slice(2, 4), digits.slice(4, 8)].filter(Boolean).join('/');
}

/** True when diffChanges() found at least one changed field. */
export const hasChanges = (changes) => Object.keys(changes).length > 0;

/** Builds a PATCH body with only the fields that changed (avoids overwriting with stale data). */
export function diffChanges(original, edited, fields) {
  return Object.fromEntries(
    fields
      .filter((field) => JSON.stringify(original[field] ?? null) !== JSON.stringify(edited[field] ?? null))
      .map((field) => [field, edited[field]]),
  );
}
