/** Sports offered in PlayRanked (assumption from the prompt pack; the SRS leaves the list open). */
export const SPORTS = [
  { id: 'cricket', name: 'Cricket', icon: 'baseball-outline' },
  { id: 'football', name: 'Football', icon: 'football-outline' },
  { id: 'badminton', name: 'Badminton', icon: 'tennisball-outline' },
  { id: 'tennis', name: 'Tennis', icon: 'tennisball' },
  { id: 'padel', name: 'Padel', icon: 'golf-outline' },
  { id: 'table-tennis', name: 'Table Tennis', icon: 'ellipse-outline' },
  { id: 'basketball', name: 'Basketball', icon: 'basketball-outline' },
];

export const SKILL_LEVELS = [
  { value: 'BEGINNER', label: 'Beginner' },
  { value: 'INTERMEDIATE', label: 'Intermediate' },
  { value: 'ADVANCED', label: 'Advanced' },
  { value: 'PRO', label: 'Pro' },
];

export const DEFAULT_SKILL_LEVEL = 'BEGINNER';

/** Never returns undefined: an unknown id (e.g. a sport added on the server later) gets a generic entry. */
export const getSport = (sportId) =>
  SPORTS.find((sport) => sport.id === sportId) ?? { id: sportId, name: sportId, icon: 'trophy-outline' };

export const getSkillLabel = (value) =>
  SKILL_LEVELS.find((level) => level.value === value)?.label ?? 'Beginner';
