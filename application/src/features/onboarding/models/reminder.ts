export const REMINDER_MOMENTS = ["morning", "lunchtime", "evening"] as const;

export type ReminderMoment = (typeof REMINDER_MOMENTS)[number];

// What the User picked on the Reminder screen: a moment of the day, or "none" to get no notification.
export type Reminder = ReminderMoment | "none";
