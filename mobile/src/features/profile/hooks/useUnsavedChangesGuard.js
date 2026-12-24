import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Asks "Discard changes?" when the user leaves a screen with unsaved edits
 * (back button, swipe or Android hardware back).
 *
 * Returns:
 * - isAsking: true while the dialog should be shown
 * - keepEditing(): closes the dialog and stays
 * - discard(): closes the dialog and leaves the screen
 * - allowLeave(): call after a successful save, so leaving is no longer blocked
 */
export default function useUnsavedChangesGuard(navigation, isDirty) {
  const [pendingAction, setPendingAction] = useState(null);
  const leaveAllowed = useRef(false);

  useEffect(
    () =>
      navigation.addListener('beforeRemove', (event) => {
        if (!isDirty || leaveAllowed.current) return;
        event.preventDefault();
        setPendingAction(event.data.action);
      }),
    [navigation, isDirty],
  );

  const keepEditing = useCallback(() => setPendingAction(null), []);
  const allowLeave = useCallback(() => {
    leaveAllowed.current = true;
  }, []);
  const discard = useCallback(() => {
    const action = pendingAction;
    setPendingAction(null);
    leaveAllowed.current = true;
    navigation.dispatch(action);
  }, [navigation, pendingAction]);

  return { isAsking: Boolean(pendingAction), keepEditing, discard, allowLeave };
}
