import { zodResolver } from "@hookform/resolvers/zod";
import { router } from "expo-router";
import type { TFunction } from "i18next";
import { useMemo } from "react";
import { Controller, useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { KeyboardAvoidingView, Platform, StyleSheet } from "react-native";
import { z } from "zod";

import { OnboardingQuestionLayout } from "@/features/onboarding/components/onboarding-question-layout";
import { useOnboardingStore } from "@/features/onboarding/onboarding-store";
import { TextInput } from "@/shared/components/text-input";

const MIN_PASSWORD_LENGTH = 8;

// The messages are translated, so the schema is built for a given language.
function createSignUpSchema(t: TFunction) {
  const schema = z.object({
    firstName: z.string().trim().min(1, t("onboarding.onboardingSignUp.firstName.required")),
    email: z
      .string()
      .trim()
      .pipe(z.email(t("onboarding.onboardingSignUp.email.invalid"))),
    password: z.string().min(MIN_PASSWORD_LENGTH, t("onboarding.onboardingSignUp.password.tooShort")),
  });
  return schema;
}

type SignUpForm = z.infer<ReturnType<typeof createSignUpSchema>>;

function goToNextQuestion() {
  router.push("/commitment");
}

export function OnboardingSignUpScreen() {
  const { t } = useTranslation();
  const firstName = useOnboardingStore((state) => state.firstName);
  const email = useOnboardingStore((state) => state.email);
  const password = useOnboardingStore((state) => state.password);
  const setFirstName = useOnboardingStore((state) => state.setFirstName);
  const setEmail = useOnboardingStore((state) => state.setEmail);
  const setPassword = useOnboardingStore((state) => state.setPassword);

  const defaultValues: SignUpForm = { firstName, email, password };
  const schema = useMemo(() => createSignUpSchema(t), [t]);
  const resolver = zodResolver(schema);
  const formOptions = { mode: "onChange", defaultValues, resolver } as const;
  const { control, handleSubmit, formState } = useForm<SignUpForm>(formOptions);
  const { isValid, touchedFields, errors } = formState;

  function submit(values: SignUpForm) {
    setFirstName(values.firstName);
    setEmail(values.email);
    setPassword(values.password);
    goToNextQuestion();
  }

  function errorOf(field: keyof SignUpForm) {
    const isTouched = touchedFields[field] === true;
    return isTouched ? errors[field]?.message : undefined;
  }

  const action = {
    label: t("onboarding.onboardingSignUp.submit"),
    onPress: handleSubmit(submit),
    disabled: !isValid,
  };

  const behavior = Platform.OS === "ios" ? "padding" : undefined;

  return (
    <KeyboardAvoidingView behavior={behavior} style={styles.container}>
      <OnboardingQuestionLayout
        title={t("onboarding.onboardingSignUp.title")}
        subtitle={t("onboarding.onboardingSignUp.subtitle")}
        action={action}
      >
        <Controller
          control={control}
          name="firstName"
          render={({ field }) => (
            <TextInput
              label={t("onboarding.onboardingSignUp.firstName.label")}
              placeholder={t("onboarding.onboardingSignUp.firstName.placeholder")}
              autoCapitalize="words"
              autoComplete="given-name"
              textContentType="givenName"
              value={field.value}
              onChangeText={field.onChange}
              onBlur={field.onBlur}
              error={errorOf("firstName")}
            />
          )}
        />
        <Controller
          control={control}
          name="email"
          render={({ field }) => (
            <TextInput
              label={t("onboarding.onboardingSignUp.email.label")}
              placeholder={t("onboarding.onboardingSignUp.email.placeholder")}
              autoCapitalize="none"
              autoComplete="email"
              keyboardType="email-address"
              textContentType="emailAddress"
              value={field.value}
              onChangeText={field.onChange}
              onBlur={field.onBlur}
              error={errorOf("email")}
            />
          )}
        />
        <Controller
          control={control}
          name="password"
          render={({ field }) => (
            <TextInput
              label={t("onboarding.onboardingSignUp.password.label")}
              placeholder={t("onboarding.onboardingSignUp.password.placeholder")}
              autoCapitalize="none"
              autoComplete="new-password"
              secureTextEntry
              textContentType="newPassword"
              value={field.value}
              onChangeText={field.onChange}
              onBlur={field.onBlur}
              error={errorOf("password")}
            />
          )}
        />
      </OnboardingQuestionLayout>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
});
