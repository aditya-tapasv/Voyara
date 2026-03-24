export const CITY_OPTIONS = [
  'Paris',
  'Tokyo',
  'Bali',
  'New York',
  'London',
  'Barcelona',
] as const;

export type CityOption = (typeof CITY_OPTIONS)[number];

export const BUDGET_MIN = 500;
export const BUDGET_MAX = 5000;
export const BUDGET_STEP = 100;

export const STAGE_ORDER = [
  'ONBOARDING',
  'SETUP',
  'ADD_MEMBERS',
  'CITY_VOTE',
  'BUDGET_VOTE',
  'GENERATING',
  'ITINERARY',
] as const;

export type Stage =
  (typeof STAGE_ORDER)[number];

