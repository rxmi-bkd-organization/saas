import { Button, StyleSheet, Text, View } from "react-native";

import { useAuthStore } from "@/features/auth/auth-store";

export function ProfileScreen() {
  const user = useAuthStore((state) => state.user);
  const signOut = useAuthStore((state) => state.signOut);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Profile</Text>
      <Text>Email: {user?.email}</Text>
      <Text>Role: {user?.role}</Text>
      <Text>Member since: {user ? new Date(user.createdAt).toLocaleDateString() : ""}</Text>
      <Button title="Log out" onPress={() => void signOut()} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  title: { fontSize: 24, fontWeight: "600", marginBottom: 8 },
});
