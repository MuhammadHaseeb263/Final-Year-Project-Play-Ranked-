import { useCallback } from 'react';
import { DEFAULT_SKILL_LEVEL } from '../../../constants/sports';

/**
 * Pure helpers for the favourite-sports list: [{ sportId, skillLevel }].
 * Shared by S11 (grid) and S46 (chips) so the add / remove / skill logic exists once.
 */
export default function useSportsSelection(sports, onChange) {
  const isSelected = useCallback((sportId) => sports.some((sport) => sport.sportId === sportId), [sports]);

  const toggle = useCallback(
    (sportId) =>
      onChange(
        isSelected(sportId)
          ? sports.filter((sport) => sport.sportId !== sportId)
          : [...sports, { sportId, skillLevel: DEFAULT_SKILL_LEVEL }],
      ),
    [sports, onChange, isSelected],
  );

  const setSkill = useCallback(
    (sportId, skillLevel) => onChange(sports.map((sport) => (sport.sportId === sportId ? { ...sport, skillLevel } : sport))),
    [sports, onChange],
  );

  return { isSelected, toggle, setSkill };
}
