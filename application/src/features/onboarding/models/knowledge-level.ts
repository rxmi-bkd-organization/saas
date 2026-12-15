export const KNOWLEDGE_LEVELS = ["beginner", "intermediate", "advanced"] as const;

export type KnowledgeLevel = (typeof KNOWLEDGE_LEVELS)[number];
