export const TOPIC_IDS = [
  "prophet-life",
  "companions",
  "caliphates",
  "golden-age",
  "al-andalus",
  "ottoman-empire",
] as const;

export type TopicId = (typeof TOPIC_IDS)[number];
