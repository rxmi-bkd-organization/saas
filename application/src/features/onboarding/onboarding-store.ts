import { create } from "zustand";

import type { AgeRange } from "./models/age-range";
import type { Gender } from "./models/gender";
import type { TopicId } from "./models/topic";

type OnboardingState = {
  interests: TopicId[];
  toggleInterest: (topicId: TopicId) => void;
  gender: Gender | null;
  setGender: (gender: Gender) => void;
  ageRange: AgeRange | null;
  setAgeRange: (ageRange: AgeRange) => void;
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

  const initialState: OnboardingState = {
    interests: [],
    toggleInterest,
    gender: null,
    setGender,
    ageRange: null,
    setAgeRange,
  };

  return initialState;
});
