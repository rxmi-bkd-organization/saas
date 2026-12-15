import { router } from "expo-router";
import { useTranslation } from "react-i18next";

import { ChoiceRow } from "@/features/onboarding/components/choice-row";
import { OnboardingQuestionLayout } from "@/features/onboarding/components/onboarding-question-layout";
import { TOPIC_IDS } from "@/features/onboarding/models/topic";
import { useOnboardingStore } from "@/features/onboarding/onboarding-store";

function goToNextQuestion() {
  router.push("/gender");
}

export function InterestsScreen() {
  const { t } = useTranslation();
  const interests = useOnboardingStore((state) => state.interests);
  const toggleInterest = useOnboardingStore((state) => state.toggleInterest);

  const action = {
    label: t("onboarding.continue"),
    onPress: goToNextQuestion,
    disabled: interests.length === 0,
  };

  return (
    <OnboardingQuestionLayout
      title={t("onboarding.interests.title")}
      subtitle={t("onboarding.interests.subtitle")}
      action={action}
    >
      {TOPIC_IDS.map((topicId) => (
        <ChoiceRow
          key={topicId}
          label={t(`onboarding.interests.topics.${topicId}`)}
          selected={interests.includes(topicId)}
          onPress={() => toggleInterest(topicId)}
        />
      ))}
    </OnboardingQuestionLayout>
  );
}
