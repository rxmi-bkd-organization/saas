import { useTranslation } from "react-i18next";
import { Button, StyleSheet, Text, View } from "react-native";

import { useAuthStore } from "@/features/auth/auth-store";
import { LanguagePicker } from "@/features/internationalization/components/language-picker";

export function ProfileScreen() {
  const { t, i18n } = useTranslation();
  const user = useAuthStore((state) => state.user);
  const signOut = useAuthStore((state) => state.signOut);

  const memberSince = user ? new Date(user.createdAt).toLocaleDateString(i18n.language) : "";

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{t("profile.title")}</Text>
      <Text>{t("profile.email", { email: user?.email })}</Text>
      <Text>{t("profile.role", { role: user?.role })}</Text>
      <Text>{t("profile.memberSince", { date: memberSince })}</Text>
      <Button title={t("profile.logOut")} onPress={() => void signOut()} />
      <LanguagePicker />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    padding: 24,
  },
  title: { fontSize: 24, fontWeight: "600", marginBottom: 8 },
});
