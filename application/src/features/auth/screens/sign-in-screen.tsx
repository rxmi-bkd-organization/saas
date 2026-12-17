import { Link } from "expo-router";
import { useTranslation } from "react-i18next";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { useAuthStore } from "@/features/auth/auth-store";
import { LanguagePicker } from "@/features/internationalization/components/language-picker";

export function SignInScreen() {
  const { t } = useTranslation();
  const signIn = useAuthStore((state) => state.signIn);

  async function submit() {
    try {
      await signIn("admin@example.com", "admin1234");
    } catch (error) {
      console.error("sign in failed", error);
    }
  }

  return (
    <View style={styles.container}>
      <Text>{t("auth.signIn.title")}</Text>
      <Pressable onPress={submit}>
        <Text>{t("auth.signIn.submit")}</Text>
      </Pressable>
      <Link href={"/forgot-password"}>
        <Text>{t("auth.signIn.forgotPassword")}</Text>
      </Link>
      <LanguagePicker />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center" },
});
