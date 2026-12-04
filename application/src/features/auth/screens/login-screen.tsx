import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ActivityIndicator, Pressable, StyleSheet, Text, TextInput, View } from "react-native";

import { useAuthStore } from "@/features/auth/auth-store";
import { LanguagePicker } from "@/features/internationalization/components/language-picker";
import { ApiError } from "@/shared/api/errors/api-error";
import { NetworkError } from "@/shared/api/errors/network-error";

type LoginErrorKey = "invalidCredentials" | "accountDisabled" | "tooManyAttempts" | "network" | "generic";

function loginErrorKey(error: unknown): LoginErrorKey {
  if (error instanceof ApiError) {
    switch (error.status) {
      case 401:
        return "invalidCredentials";
      case 403:
        return "accountDisabled";
      case 429:
        return "tooManyAttempts";
    }
  }
  if (error instanceof NetworkError) {
    return "network";
  }
  return "generic";
}

export function LoginScreen() {
  const { t } = useTranslation();
  const signIn = useAuthStore((state) => state.signIn);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorKey, setErrorKey] = useState<LoginErrorKey | null>(null);

  async function submit() {
    setSubmitting(true);
    setErrorKey(null);
    try {
      await signIn(email.trim(), password);
    } catch (e) {
      setErrorKey(loginErrorKey(e));
      setSubmitting(false);
    }
  }

  const canSubmit = !submitting && email.trim() !== "" && password !== "";

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{t("auth.login.title")}</Text>
      <TextInput
        style={styles.input}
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
        style={styles.input}
        placeholder={t("auth.login.password")}
        secureTextEntry
        autoComplete="current-password"
        textContentType="password"
        value={password}
        onChangeText={setPassword}
        editable={!submitting}
        onSubmitEditing={() => canSubmit && void submit()}
      />
      {errorKey && <Text style={styles.error}>{t(`auth.login.errors.${errorKey}`)}</Text>}
      <Pressable
        style={[styles.button, !canSubmit && styles.buttonDisabled]}
        disabled={!canSubmit}
        onPress={() => void submit()}
      >
        {submitting ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.buttonText}>{t("auth.login.submit")}</Text>
        )}
      </Pressable>
      <LanguagePicker />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 24, gap: 12 },
  title: { fontSize: 24, fontWeight: "600", marginBottom: 8 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 12,
  },
  error: { color: "#b00020" },
  button: {
    backgroundColor: "#208AEF",
    borderRadius: 8,
    padding: 14,
    alignItems: "center",
  },
  buttonDisabled: { opacity: 0.5 },
  buttonText: { color: "#fff", fontWeight: "600" },
});
