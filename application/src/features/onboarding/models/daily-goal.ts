export const DAILY_GOALS = [5, 10, 15, 20] as const;

// A Daily Goal, in minutes.
export type DailyGoal = (typeof DAILY_GOALS)[number];
