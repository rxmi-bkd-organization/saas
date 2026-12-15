import { StyleSheet, View } from "react-native";

import { palette, withOpacity } from "@/shared/theme";

import { Tasbih } from "./tasbih";

type LogoProps = {
  size: number;
  surface?: "dark" | "light";
};

export function Logo({ size, surface = "dark" }: LogoProps) {
  const dimensions = { width: size, height: size, borderRadius: size / 2 };
  const containerStyle = [styles.container, surface === "dark" ? styles.dark : styles.light, dimensions];
  const beadsColor = surface === "dark" ? palette.gold300 : palette.gold500;

  return (
    <View style={containerStyle}>
      <Tasbih size={size / 2} color={beadsColor} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
  },
  dark: {
    backgroundColor: withOpacity(palette.cream50, 0.1),
    borderColor: withOpacity(palette.gold400, 0.6),
    boxShadow: `0 25px 50px -12px ${withOpacity(palette.forest800, 0.4)}`,
  },
  light: {
    backgroundColor: palette.cream50,
    borderColor: palette.gold300,
    boxShadow: `0 10px 15px -3px ${withOpacity(palette.gold500, 0.15)}`,
  },
});
