import { Link } from "expo-router";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";

import { LanguagePicker } from "@/features/internationalization/components/language-picker";

import { sendForgottenPasswordEmail } from "../auth-api";

export function ForgotPasswordScreen() {
  const { t } = useTranslation();
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [sentTo, setSentTo] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);

  async function submit() {
    try {
      setSubmitting(true);
      setFailed(false);
      await sendForgottenPasswordEmail(email);
      setSentTo(email);
    } catch {
      setFailed(true);
      setSubmitting(false);
    }
  }

  const canSubmit = !submitting && email.trim() !== "";

  return (
    <View style={styles.container}>
      <Text>{t("auth.forgotPassword.title")}</Text>
      {sentTo === null ? (
        <>
          <TextInput
            placeholder={t("auth.forgotPassword.email")}
            autoCapitalize="none"
            autoComplete="email"
            keyboardType="email-address"
            textContentType="emailAddress"
            value={email}
            onChangeText={setEmail}
            editable={!submitting}
          />
          {failed && <Text>{t("auth.forgotPassword.error")}</Text>}
          <Pressable disabled={!canSubmit} onPress={submit}>
            <Text>{t("auth.forgotPassword.submit")}</Text>
          </Pressable>
        </>
      ) : (
        <Text>{t("auth.forgotPassword.success", { email: sentTo })}</Text>
      )}
      <Link href="/login">{t("auth.forgotPassword.backToLogin")}</Link>
      <LanguagePicker />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center" },
});
