export const AGE_RANGES = ["15-24", "25-34", "35-44", "45-plus"] as const;

export type AgeRange = (typeof AGE_RANGES)[number];
