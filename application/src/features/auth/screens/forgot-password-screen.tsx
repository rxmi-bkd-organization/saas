import { useTranslation } from "react-i18next";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { sendForgottenPasswordEmail } from "../auth-api";

export function ForgotPasswordScreen() {
  const { t } = useTranslation();

  async function submit() {
    try {
      await sendForgottenPasswordEmail("admin@example.com");
    } catch (error) {
      console.error("forgot password failed", error);
    }
  }

  return (
    <View style={styles.container}>
      <Text>{t("auth.forgotPassword.title")}</Text>
      <Pressable onPress={submit}>
        <Text>{t("auth.forgotPassword.submit")}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center" },
});
