import { Redirect } from "expo-router";

// The app opens on "/", which has no screen of its own: it leads to the profile.
export default function Index() {
  return <Redirect href="/profile" />;
}
