import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect, useState } from "react";

import { useAuthStore } from "@/features/auth/auth-store";
import { useLanguageStore } from "@/features/internationalization/language-store";

// The splash screen stays visible until the stored Access Token
// has been checked and the stored language has been applied.
void SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [isReady, setIsReady] = useState(false);

  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const restoreAuth = useAuthStore((state) => state.restore);

  const restoreLanguage = useLanguageStore((state) => state.restore);

  useEffect(() => {
    async function start() {
      await Promise.all([restoreAuth(), restoreLanguage()]);
      setIsReady(true);
      await SplashScreen.hideAsync();
    }

    void start();
  }, [restoreAuth, restoreLanguage]);

  // Nothing to show yet: the splash screen is still covering the app.
  if (!isReady) return null;

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Protected guard={isAuthenticated} redirectTo={"/welcome"}>
        <Stack.Screen name="(app)" />
      </Stack.Protected>
      <Stack.Protected guard={!isAuthenticated}>
        <Stack.Screen name="(onboarding)" />
        <Stack.Screen name="(auth)" />
      </Stack.Protected>
    </Stack>
  );
}
