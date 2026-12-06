import { useTranslation } from "react-i18next";
import { Button, StyleSheet, Text, View } from "react-native";

import { useAuthStore } from "@/features/auth/auth-store";
import { LanguagePicker } from "@/features/internationalization/components/language-picker";

export function ProfileScreen() {
  const { t } = useTranslation();
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);

  return (
    <View style={styles.container}>
      <Text>{t("profile.title")}</Text>
      <Text>{t("profile.email", { email: user?.email })}</Text>
      <Text>{t("profile.role", { role: user?.role })}</Text>
      <Button title={t("profile.logout")} onPress={logout} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center" },
});
