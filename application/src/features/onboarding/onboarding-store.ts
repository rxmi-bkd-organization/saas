import { create } from "zustand";

import type { AgeRange } from "./models/age-range";
import type { DailyGoal } from "./models/daily-goal";
import type { Gender } from "./models/gender";
import type { KnowledgeLevel } from "./models/knowledge-level";
import type { Reminder } from "./models/reminder";
import type { TopicId } from "./models/topic";

type OnboardingState = {
  interests: TopicId[];
  toggleInterest: (topicId: TopicId) => void;
  gender: Gender | null;
  setGender: (gender: Gender) => void;
  ageRange: AgeRange | null;
  setAgeRange: (ageRange: AgeRange) => void;
  knowledgeLevel: KnowledgeLevel | null;
  setKnowledgeLevel: (knowledgeLevel: KnowledgeLevel) => void;
  dailyGoal: DailyGoal | null;
  setDailyGoal: (dailyGoal: DailyGoal) => void;
  reminder: Reminder | null;
  setReminder: (reminder: Reminder) => void;
  firstName: string;
  setFirstName: (firstName: string) => void;
  email: string;
  setEmail: (email: string) => void;
  // Kept only until the commitment screen sends the sign up request.
  password: string;
  setPassword: (password: string) => void;
};

export const useOnboardingStore = create<OnboardingState>()((set, get) => {
  function setInterests(interests: TopicId[]) {
    const update: Partial<OnboardingState> = { interests };
    set(update);
  }

  function toggleInterest(topicId: TopicId) {
    const { interests } = get();
    const isPicked = interests.includes(topicId);
    const nextInterests = isPicked ? interests.filter((interest) => interest !== topicId) : [...interests, topicId];
    setInterests(nextInterests);
  }

  function setGender(gender: Gender) {
    const update: Partial<OnboardingState> = { gender };
    set(update);
  }

  function setAgeRange(ageRange: AgeRange) {
    const update: Partial<OnboardingState> = { ageRange };
    set(update);
  }

  function setKnowledgeLevel(knowledgeLevel: KnowledgeLevel) {
    const update: Partial<OnboardingState> = { knowledgeLevel };
    set(update);
  }

  function setDailyGoal(dailyGoal: DailyGoal) {
    const update: Partial<OnboardingState> = { dailyGoal };
    set(update);
  }

  function setReminder(reminder: Reminder) {
    const update: Partial<OnboardingState> = { reminder };
    set(update);
  }

  function setFirstName(firstName: string) {
    const update: Partial<OnboardingState> = { firstName };
    set(update);
  }

  function setEmail(email: string) {
    const update: Partial<OnboardingState> = { email };
    set(update);
  }

  function setPassword(password: string) {
    const update: Partial<OnboardingState> = { password };
    set(update);
  }

  const initialState: OnboardingState = {
    interests: [],
    toggleInterest,
    gender: null,
    setGender,
    ageRange: null,
    setAgeRange,
    knowledgeLevel: null,
    setKnowledgeLevel,
    dailyGoal: null,
    setDailyGoal,
    reminder: null,
    setReminder,
    firstName: "",
    setFirstName,
    email: "",
    setEmail,
    password: "",
    setPassword,
  };

  return initialState;
});
