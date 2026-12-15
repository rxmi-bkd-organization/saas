import type { ReactNode } from "react";
import { ScrollView, StyleSheet, Text } from "react-native";

import { BackButton } from "@/shared/components/back-button";
import { GoldButton } from "@/shared/components/gold-button";
import { fontSizes, fonts, palette, spacing, withOpacity } from "@/shared/theme";

import { OnboardingLayout } from "./onboarding-layout";

type OnboardingQuestionAction = {
  label: string;
  onPress: () => void;
  disabled?: boolean;
};

type OnboardingQuestionLayoutProps = {
  title: string;
  subtitle?: string;
  action: OnboardingQuestionAction;
  children: ReactNode;
};

export function OnboardingQuestionLayout({ title, subtitle, action, children }: OnboardingQuestionLayoutProps) {
  return (
    <OnboardingLayout>
      <BackButton />

      <Text accessibilityRole="header" style={styles.title}>
        {title}
      </Text>
      {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}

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
  subtitle: {
    marginTop: spacing.xs,
    fontSize: fontSizes.lg,
    color: withOpacity(palette.cream50, 0.75),
  },
  answers: {
    marginTop: spacing.md,
  },
  answersContent: {
    paddingVertical: spacing.xl,
    gap: spacing.sm,
  },
});
