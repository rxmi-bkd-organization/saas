import { router } from "expo-router";
import { useTranslation } from "react-i18next";

import { ChoiceRow } from "@/features/onboarding/components/choice-row";
import { Bars } from "@/features/onboarding/components/bars";
import { OnboardingQuestionLayout } from "@/features/onboarding/components/onboarding-question-layout";
import { KNOWLEDGE_LEVELS, type KnowledgeLevel } from "@/features/onboarding/models/knowledge-level";
import { useOnboardingStore } from "@/features/onboarding/onboarding-store";

const BARS: Record<KnowledgeLevel, 1 | 2 | 3> = {
  beginner: 1,
  intermediate: 2,
  advanced: 3,
};

function goToNextQuestion() {
  router.push("/daily-goal");
}

export function KnowledgeLevelScreen() {
  const { t } = useTranslation();
  const knowledgeLevel = useOnboardingStore((state) => state.knowledgeLevel);
  const setKnowledgeLevel = useOnboardingStore((state) => state.setKnowledgeLevel);

  const action = {
    label: t("onboarding.continue"),
    onPress: goToNextQuestion,
    disabled: knowledgeLevel === null,
  };

  return (
    <OnboardingQuestionLayout
      title={t("onboarding.knowledgeLevel.title")}
      subtitle={t("onboarding.knowledgeLevel.subtitle")}
      action={action}
    >
      {KNOWLEDGE_LEVELS.map((option) => {
        const bars = <Bars filled={BARS[option]} />;

        return (
          <ChoiceRow
            key={option}
            label={t(`onboarding.knowledgeLevel.options.${option}.name`)}
            detail={t(`onboarding.knowledgeLevel.options.${option}.description`)}
            selected={knowledgeLevel === option}
            onPress={() => setKnowledgeLevel(option)}
            icon={bars}
          />
        );
      })}
    </OnboardingQuestionLayout>
  );
}
