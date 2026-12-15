import { router } from "expo-router";
import { useTranslation } from "react-i18next";

import { ChoiceRow } from "@/features/onboarding/components/choice-row";
import { GenderMedallion } from "@/features/onboarding/components/gender-medallion";
import { OnboardingQuestionLayout } from "@/features/onboarding/components/onboarding-question-layout";
import { GENDERS } from "@/features/onboarding/models/gender";
import { useOnboardingStore } from "@/features/onboarding/onboarding-store";

function goToNextQuestion() {
  router.push("/age-range");
}

export function GenderScreen() {
  const { t } = useTranslation();
  const gender = useOnboardingStore((state) => state.gender);
  const setGender = useOnboardingStore((state) => state.setGender);

  const action = {
    label: t("onboarding.continue"),
    onPress: goToNextQuestion,
    disabled: gender === null,
  };

  return (
    <OnboardingQuestionLayout
      title={t("onboarding.gender.title")}
      subtitle={t("onboarding.gender.subtitle")}
      action={action}
    >
      {GENDERS.map((option) => {
        const medallion = <GenderMedallion gender={option} />;

        return (
          <ChoiceRow
            key={option}
            label={t(`onboarding.gender.options.${option}`)}
            selected={gender === option}
            onPress={() => setGender(option)}
            icon={medallion}
          />
        );
      })}
    </OnboardingQuestionLayout>
  );
}
