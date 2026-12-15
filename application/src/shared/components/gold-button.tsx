import { Pressable, type PressableProps, StyleSheet, Text } from "react-native";

import { fontSizes, fontWeights, gradients, palette, radii, spacing, withOpacity } from "@/shared/theme";

type GoldButtonProps = Omit<PressableProps, "children" | "style"> & {
  label: string;
};

export function GoldButton({ label, disabled, ...props }: GoldButtonProps) {
  const labelStyle = [styles.label, disabled && styles.labelDisabled];

  return (
    <Pressable accessibilityRole="button" disabled={disabled} style={styles.button} {...props}>
      <Text style={labelStyle}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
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
  labelDisabled: {
    color: palette.inkMuted,
  },
});
