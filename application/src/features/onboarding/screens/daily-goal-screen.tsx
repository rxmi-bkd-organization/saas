import { router } from "expo-router";
import { useTranslation } from "react-i18next";

import { ChoiceRow } from "@/features/onboarding/components/choice-row";
import { OnboardingQuestionLayout } from "@/features/onboarding/components/onboarding-question-layout";
import { DAILY_GOALS } from "@/features/onboarding/models/daily-goal";
import { useOnboardingStore } from "@/features/onboarding/onboarding-store";

function goToNextQuestion() {
  router.push("/reminder");
}

export function DailyGoalScreen() {
  const { t } = useTranslation();
  const dailyGoal = useOnboardingStore((state) => state.dailyGoal);
  const setDailyGoal = useOnboardingStore((state) => state.setDailyGoal);

  const action = {
    label: t("onboarding.continue"),
    onPress: goToNextQuestion,
    disabled: dailyGoal === null,
  };

  return (
    <OnboardingQuestionLayout
      title={t("onboarding.dailyGoal.title")}
      subtitle={t("onboarding.dailyGoal.subtitle")}
      action={action}
    >
      {DAILY_GOALS.map((option) => (
        <ChoiceRow
          key={option}
          label={t("onboarding.dailyGoal.minutesADay", { minutes: option })}
          detail={t(`onboarding.dailyGoal.names.${option}`)}
          selected={dailyGoal === option}
          onPress={() => setDailyGoal(option)}
        />
      ))}
    </OnboardingQuestionLayout>
  );
}
