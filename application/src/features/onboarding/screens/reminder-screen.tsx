import { router } from "expo-router";
import { useTranslation } from "react-i18next";
import { Pressable, StyleSheet, Text } from "react-native";

import { ChoiceRow } from "@/features/onboarding/components/choice-row";
import { OnboardingQuestionLayout } from "@/features/onboarding/components/onboarding-question-layout";
import { ReminderIcon } from "@/features/onboarding/components/reminder-icon";
import { REMINDER_MOMENTS } from "@/features/onboarding/models/reminder";
import { useOnboardingStore } from "@/features/onboarding/onboarding-store";
import { fontSizes, fontWeights, palette, spacing } from "@/shared/theme";

function goToNextQuestion() {
  router.push("/goal-motivation");
}

export function ReminderScreen() {
  const { t } = useTranslation();
  const reminder = useOnboardingStore((state) => state.reminder);
  const setReminder = useOnboardingStore((state) => state.setReminder);

  function skipReminder() {
    setReminder("none");
    goToNextQuestion();
  }

  const action = {
    label: t("onboarding.continue"),
    onPress: goToNextQuestion,
    disabled: reminder === null,
  };

  return (
    <OnboardingQuestionLayout
      title={t("onboarding.reminder.title")}
      subtitle={t("onboarding.reminder.subtitle")}
      action={action}
    >
      {REMINDER_MOMENTS.map((option) => {
        const icon = <ReminderIcon moment={option} />;

        return (
          <ChoiceRow
            key={option}
            label={t(`onboarding.reminder.options.${option}.name`)}
            detail={t(`onboarding.reminder.options.${option}.time`)}
            selected={reminder === option}
            onPress={() => setReminder(option)}
            icon={icon}
          />
        );
      })}

      <Pressable accessibilityRole="button" onPress={skipReminder} style={styles.skip}>
        <Text style={styles.skipLabel}>{t("onboarding.reminder.skip")}</Text>
      </Pressable>
    </OnboardingQuestionLayout>
  );
}

const styles = StyleSheet.create({
  skip: {
    alignSelf: "center",
    marginTop: spacing.md,
  },
  skipLabel: {
    fontSize: fontSizes.base,
    fontWeight: fontWeights.semibold,
    color: palette.gold300,
  },
});
