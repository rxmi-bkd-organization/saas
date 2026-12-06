import { Link } from "expo-router";
import { useTranslation } from "react-i18next";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { useAuthStore } from "@/features/auth/auth-store";
import { LanguagePicker } from "@/features/internationalization/components/language-picker";

export function LoginScreen() {
  const { t } = useTranslation();
  const login = useAuthStore((state) => state.login);

  async function submit() {
    try {
      await login("admin@example.com", "admin1234");
    } catch (error) {
      console.error("login failed", error);
    }
  }

  return (
    <View style={styles.container}>
      <Text>{t("auth.login.title")}</Text>
      <Pressable onPress={submit}>
        <Text>{t("auth.login.submit")}</Text>
      </Pressable>
      <Link href={"/forgot-password"}>
        <Text>{t("auth.login.forgotPassword")}</Text>
      </Link>
      <LanguagePicker />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center" },
});
