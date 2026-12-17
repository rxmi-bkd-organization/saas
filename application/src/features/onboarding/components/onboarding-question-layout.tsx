import type { ReactNode } from "react";
import { ScrollView, StyleSheet, Text } from "react-native";

import { BackButton } from "@/shared/components/back-button";
import { GoldButton } from "@/shared/components/gold-button";
import { fontSizes, fonts, palette, spacing } from "@/shared/theme";

import { OnboardingLayout } from "./onboarding-layout";

type OnboardingQuestionAction = {
  label: string;
  onPress: () => void;
  disabled?: boolean;
};

type OnboardingQuestionLayoutProps = {
  title: string;
  action: OnboardingQuestionAction;
  children: ReactNode;
};

export function OnboardingQuestionLayout({ title, action, children }: OnboardingQuestionLayoutProps) {
  return (
    <OnboardingLayout>
      <BackButton />

      <Text accessibilityRole="header" style={styles.title}>
        {title}
      </Text>

      <ScrollView style={styles.answers} contentContainerStyle={styles.answersContent}>
        {children}
      </ScrollView>

      <GoldButton label={action.label} onPress={action.onPress} disabled={action.disabled} />
    </OnboardingLayout>
  );
}

const styles = StyleSheet.create({
  title: {
    marginTop: spacing.xl,
    fontFamily: fonts.serif,
    fontSize: fontSizes["3xl"],
    color: palette.cream50,
  },
  answers: {
    marginTop: spacing.md,
  },
  answersContent: {
    paddingVertical: spacing.xl,
    gap: spacing.sm,
  },
});
