import { router } from "expo-router";
import { useTranslation } from "react-i18next";

import { OnboardingQuestionLayout } from "@/features/onboarding/components/onboarding-question-layout";
import type { DailyGoal } from "@/features/onboarding/models/daily-goal";
import { useOnboardingStore } from "@/features/onboarding/onboarding-store";
import { LabelValueCard } from "@/shared/components/label-value-card";

const PERIOD_DAYS = { week: 7, month: 30, year: 365 } as const;

const PERIODS = Object.keys(PERIOD_DAYS) as (keyof typeof PERIOD_DAYS)[];

const MINUTES_PER_HOUR = 60;

function goToNextQuestion() {
  router.push("/onboarding-sign-up");
}

type GoalTime = { hours: number; minutes: number };

// The time a Daily Goal adds up to over a number of days.
function getGoalTime(dailyGoal: DailyGoal, days: number): GoalTime {
  const totalMinutes = dailyGoal * days;
  const hours = Math.floor(totalMinutes / MINUTES_PER_HOUR);
  const minutes = totalMinutes % MINUTES_PER_HOUR;

  const time = { hours, minutes };
  return time;
}

export function GoalMotivationScreen() {
  const { t } = useTranslation();
  const dailyGoal = useOnboardingStore((state) => state.dailyGoal);

  // The Daily Goal screen comes first, so a goal is always picked by now.
  if (dailyGoal === null) return null;

  function formatTime({ hours, minutes }: GoalTime) {
    if (hours === 0) {
      const params = { minutes };
      return t("onboarding.goalMotivation.minutes", params);
    }

    if (minutes === 0) {
      const params = { hours };
      return t("onboarding.goalMotivation.hours", params);
    }

    const params = { hours, minutes };
    return t("onboarding.goalMotivation.hoursAndMinutes", params);
  }

  const action = {
    label: t("onboarding.continue"),
    onPress: goToNextQuestion,
  };

  const rows = PERIODS.map((period) => {
    const time = getGoalTime(dailyGoal, PERIOD_DAYS[period]);

    const row = {
      label: t(`onboarding.goalMotivation.periods.${period}`),
      value: formatTime(time),
    };
    return row;
  });

  const titleParams = { minutes: dailyGoal };

  return (
    <OnboardingQuestionLayout
      title={t("onboarding.goalMotivation.title", titleParams)}
      subtitle={t("onboarding.goalMotivation.subtitle")}
      action={action}
    >
      <LabelValueCard rows={rows} />
    </OnboardingQuestionLayout>
  );
}
