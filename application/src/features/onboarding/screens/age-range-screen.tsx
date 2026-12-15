import { router } from "expo-router";
import { useTranslation } from "react-i18next";

import { ChoiceRow } from "@/features/onboarding/components/choice-row";
import { OnboardingQuestionLayout } from "@/features/onboarding/components/onboarding-question-layout";
import { AGE_RANGES } from "@/features/onboarding/models/age-range";
import { useOnboardingStore } from "@/features/onboarding/onboarding-store";

function goToNextQuestion() {
  router.push("/knowledge-level");
}

export function AgeRangeScreen() {
  const { t } = useTranslation();
  const ageRange = useOnboardingStore((state) => state.ageRange);
  const setAgeRange = useOnboardingStore((state) => state.setAgeRange);

  const action = {
    label: t("onboarding.continue"),
    onPress: goToNextQuestion,
    disabled: ageRange === null,
  };

  return (
    <OnboardingQuestionLayout
      title={t("onboarding.ageRange.title")}
      subtitle={t("onboarding.ageRange.subtitle")}
      action={action}
    >
      {AGE_RANGES.map((option) => (
        <ChoiceRow
          key={option}
          label={t(`onboarding.ageRange.options.${option}`)}
          selected={ageRange === option}
          onPress={() => setAgeRange(option)}
        />
      ))}
    </OnboardingQuestionLayout>
  );
}
