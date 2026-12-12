import { Pressable, type PressableProps, StyleSheet, Text } from "react-native";

import { fontSizes, fontWeights, gradients, palette, radii, spacing, withOpacity } from "@/shared/theme";

type GoldButtonProps = Omit<PressableProps, "children" | "style"> & {
  label: string;
};

export function GoldButton({ label, ...props }: GoldButtonProps) {
  return (
    <Pressable accessibilityRole="button" style={styles.button} {...props}>
      <Text style={styles.label}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    width: "100%",
    paddingVertical: spacing.lg,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: radii["2xl"],
    backgroundImage: gradients.gold,
    outlineWidth: 4,
    outlineColor: withOpacity(palette.gold200, 0.7),
  },
  label: {
    fontSize: fontSizes.lg,
    fontWeight: fontWeights.bold,
    color: palette.forest800,
  },
});
