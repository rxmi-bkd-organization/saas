import { Link } from "expo-router";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";

import { useAuthStore } from "@/features/auth/auth-store";
import { LanguagePicker } from "@/features/internationalization/components/language-picker";

export function LoginScreen() {
  const { t } = useTranslation();
  const signIn = useAuthStore((state) => state.signIn);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [failed, setFailed] = useState(false);

  async function submit() {
    try {
      setSubmitting(true);
      setFailed(false);
      await signIn(email.trim(), password);
    } catch {
      setFailed(true);
      setSubmitting(false);
    }
  }

  const canSubmit = !submitting && email.trim() !== "" && password !== "";

  return (
    <View style={styles.container}>
      <Text>{t("auth.login.title")}</Text>
      <TextInput
        placeholder={t("auth.login.email")}
        autoCapitalize="none"
        autoComplete="email"
        keyboardType="email-address"
        textContentType="emailAddress"
        value={email}
        onChangeText={setEmail}
        editable={!submitting}
      />
      <TextInput
        placeholder={t("auth.login.password")}
        secureTextEntry
        autoComplete="current-password"
        textContentType="password"
        value={password}
        onChangeText={setPassword}
        editable={!submitting}
      />
      {failed && <Text>{t("auth.login.error")}</Text>}
      <Pressable disabled={!canSubmit} onPress={submit}>
        <Text>{t("auth.login.submit")}</Text>
      </Pressable>
      <Link href="/forgot-password">{t("auth.login.forgotPassword")}</Link>
      <LanguagePicker />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center" },
});
