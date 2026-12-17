import { useState } from "react";
import { useTranslation } from "react-i18next";
import { StyleSheet, Text } from "react-native";

import { signUp } from "@/features/auth/auth-api";
import { useAuthStore } from "@/features/auth/auth-store";
import { OnboardingQuestionLayout } from "@/features/onboarding/components/onboarding-question-layout";
import { useOnboardingStore } from "@/features/onboarding/onboarding-store";
import { ApiError } from "@/shared/api/errors/api-error";
import { NetworkError } from "@/shared/api/errors/network-error";
import { Card } from "@/shared/components/card";
import { fontSizes, fonts, lineHeights, palette } from "@/shared/theme";

const COMMITMENT_DAYS = 7;

const HTTP_CONFLICT = 409;

type CommitmentError = "emailAlreadyUsed" | "network" | "other";

function toCommitmentError(error: unknown): CommitmentError {
  if (error instanceof NetworkError) return "network";
  if (error instanceof ApiError && error.status === HTTP_CONFLICT) return "emailAlreadyUsed";
  return "other";
}

export function CommitmentScreen() {
  const { t } = useTranslation();
  const firstName = useOnboardingStore((state) => state.firstName);
  const dailyGoal = useOnboardingStore((state) => state.dailyGoal);
  const email = useOnboardingStore((state) => state.email);
  const password = useOnboardingStore((state) => state.password);
  const setPassword = useOnboardingStore((state) => state.setPassword);
  const login = useAuthStore((state) => state.login);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<CommitmentError | null>(null);
  const [isSignedUp, setIsSignedUp] = useState(false);

  if (dailyGoal === null) return null;

  async function commit() {
    setIsSubmitting(true);
    setError(null);

    try {
      if (!isSignedUp) {
        await signUp(email, password);
        setIsSignedUp(true);
      }
      await login(email, password);
      setPassword("");
    } catch (caught) {
      setError(toCommitmentError(caught));
      setIsSubmitting(false);
    }
  }

  const action = {
    label: t("onboarding.commitment.submit"),
    onPress: () => void commit(),
    disabled: isSubmitting,
  };

  const pledgeParams = { firstName, minutes: dailyGoal, days: COMMITMENT_DAYS };

  return (
    <OnboardingQuestionLayout
      title={t("onboarding.commitment.title")}
      subtitle={t("onboarding.commitment.subtitle")}
      action={action}
    >
      <Card>
        <Text style={styles.pledge}>{t("onboarding.commitment.pledge", pledgeParams)}</Text>
      </Card>
      {error !== null ? <Text style={styles.error}>{t(`onboarding.commitment.errors.${error}`)}</Text> : null}
    </OnboardingQuestionLayout>
  );
}

const styles = StyleSheet.create({
  pledge: {
    textAlign: "center",
    fontFamily: fonts.serif,
    fontSize: fontSizes["2xl"],
    lineHeight: lineHeights["2xl"],
    color: palette.forest800,
  },
  error: {
    textAlign: "center",
    fontSize: fontSizes.sm,
    color: palette.danger300,
  },
});
