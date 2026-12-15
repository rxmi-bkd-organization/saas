import { create } from "zustand";

import type { TopicId } from "./models/topic";

type OnboardingState = {
  interests: TopicId[];
  toggleInterest: (topicId: TopicId) => void;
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

  const initialState: OnboardingState = {
    interests: [],
    toggleInterest,
  };

  return initialState;
});
