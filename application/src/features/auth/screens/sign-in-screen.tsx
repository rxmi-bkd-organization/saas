import { zodResolver } from "@hookform/resolvers/zod";
import { Link } from "expo-router";
import type { TFunction } from "i18next";
import { useMemo, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { z } from "zod";

import { useAuthStore } from "@/features/auth/auth-store";
import { ApiError } from "@/shared/api/errors/api-error";
import { NetworkError } from "@/shared/api/errors/network-error";
import { ForestButton } from "@/shared/components/forest-button";
import { Logo } from "@/shared/components/logo";
import { Ornament } from "@/shared/components/ornament";
import { TextInput } from "@/shared/components/text-input";
import { fontSizes, fontWeights, fonts, lineHeights, palette, radii, spacing, withOpacity } from "@/shared/theme";

const HTTP_UNAUTHORIZED = 401;
const LOGO_SIZE = 72;
const ORNAMENT_SIZE = 256;

type SignInError = "invalidCredentials" | "network" | "other";

function toSignInError(error: unknown): SignInError {
  if (error instanceof NetworkError) return "network";
  if (error instanceof ApiError && error.status === HTTP_UNAUTHORIZED) return "invalidCredentials";
  return "other";
}

// The messages are translated, so the schema is built for a given language.
// The password has no minimum length: that rule belongs to sign up.
function createSignInSchema(t: TFunction) {
  const schema = z.object({
    email: z
      .string()
      .trim()
      .pipe(z.email(t("auth.signIn.email.invalid"))),
    password: z.string().min(1, t("auth.signIn.password.required")),
  });
  return schema;
}

type SignInForm = z.infer<ReturnType<typeof createSignInSchema>>;

function Header() {
  const { t } = useTranslation();

  return (
    <View style={styles.header}>
      <Logo size={LOGO_SIZE} surface="light" />
      <Text accessibilityRole="header" style={styles.title}>
        {t("auth.signIn.title")}
      </Text>
      <Text style={styles.subtitle}>{t("auth.signIn.subtitle")}</Text>
    </View>
  );
}

function NewHere() {
  const { t } = useTranslation();

  return (
    <Text style={styles.newHere}>
      {t("auth.signIn.newHere")} <Text style={styles.createAccount}>{t("auth.signIn.createAccount")}</Text>
    </Text>
  );
}

export function SignInScreen() {
  const { t } = useTranslation();
  const insets = useSafeAreaInsets();
  const signIn = useAuthStore((state) => state.signIn);
  const [error, setError] = useState<SignInError | null>(null);

  const defaultValues: SignInForm = { email: "", password: "" };
  const schema = useMemo(() => createSignInSchema(t), [t]);
  const resolver = zodResolver(schema);
  const formOptions = { mode: "onChange", defaultValues, resolver } as const;
  const { control, handleSubmit, formState } = useForm<SignInForm>(formOptions);
  const { isValid, isSubmitting, touchedFields, errors } = formState;

  async function submit(values: SignInForm) {
    setError(null);
    try {
      await signIn(values.email, values.password);
    } catch (caught) {
      setError(toSignInError(caught));
    }
  }

  function errorOf(field: keyof SignInForm) {
    const isTouched = touchedFields[field] === true;
    return isTouched ? errors[field]?.message : undefined;
  }

  const behavior = Platform.OS === "ios" ? "padding" : undefined;
  const contentStyle = [styles.content, { paddingTop: insets.top, paddingBottom: insets.bottom + spacing.xl }];

  return (
    <KeyboardAvoidingView behavior={behavior} style={styles.container}>
      <Ornament size={ORNAMENT_SIZE} opacity={0.3} style={styles.ornament} />
      <ScrollView contentContainerStyle={contentStyle} keyboardShouldPersistTaps="handled">
        <Header />

        <View style={styles.card}>
          <Controller
            control={control}
            name="email"
            render={({ field }) => (
              <TextInput
                surface="light"
                label={t("auth.signIn.email.label")}
                placeholder={t("auth.signIn.email.placeholder")}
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
                surface="light"
                label={t("auth.signIn.password.label")}
                placeholder={t("auth.signIn.password.placeholder")}
                autoCapitalize="none"
                autoComplete="current-password"
                secureTextEntry
                textContentType="password"
                value={field.value}
                onChangeText={field.onChange}
                onBlur={field.onBlur}
                error={errorOf("password")}
              />
            )}
          />

          <Link href={"/forgot-password"} style={styles.forgotPassword}>
            {t("auth.signIn.forgotPassword")}
          </Link>

          {error !== null ? <Text style={styles.error}>{t(`auth.signIn.errors.${error}`)}</Text> : null}

          <ForestButton
            label={t("auth.signIn.submit")}
            onPress={() => void handleSubmit(submit)()}
            disabled={!isValid || isSubmitting}
          />
        </View>

        <NewHere />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: palette.cream100,
  },
  ornament: {
    position: "absolute",
    top: -80,
    right: -96,
  },
  content: {
    flexGrow: 1,
    justifyContent: "center",
    paddingHorizontal: spacing.lg,
    gap: spacing["2xl"],
  },
  header: {
    alignItems: "center",
    gap: spacing.xs,
  },
  title: {
    marginTop: spacing.md,
    textAlign: "center",
    fontFamily: fonts.serif,
    fontSize: fontSizes["4xl"],
    lineHeight: lineHeights["4xl"],
    color: palette.forest700,
  },
  subtitle: {
    textAlign: "center",
    fontSize: fontSizes.lg,
    color: palette.inkMuted,
  },
  card: {
    gap: spacing.lg,
    padding: spacing.xl,
    borderRadius: radii["4xl"],
    borderWidth: 1,
    borderColor: palette.cream200,
    backgroundColor: palette.cream50,
    boxShadow: `0 20px 25px -5px ${withOpacity(palette.forest800, 0.1)}`,
  },
  forgotPassword: {
    alignSelf: "flex-end",
    fontSize: fontSizes.base,
    fontWeight: fontWeights.medium,
    color: palette.gold500,
  },
  error: {
    textAlign: "center",
    fontSize: fontSizes.sm,
    color: palette.danger600,
  },
  newHere: {
    textAlign: "center",
    fontSize: fontSizes.base,
    color: palette.inkMuted,
  },
  createAccount: {
    fontWeight: fontWeights.semibold,
    color: palette.forest600,
  },
});
