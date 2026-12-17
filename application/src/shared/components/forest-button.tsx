import { Pressable, type PressableProps, StyleSheet, Text } from "react-native";

import { fontSizes, fontWeights, palette, radii, spacing, withOpacity } from "@/shared/theme";

type ForestButtonProps = Omit<PressableProps, "children" | "style"> & {
  label: string;
};

// The primary button of the cream pages, as GoldButton is on the deep green ones.
export function ForestButton({ label, disabled, ...props }: ForestButtonProps) {
  const buttonStyle = [styles.button, disabled && styles.buttonDisabled];

  return (
    <Pressable accessibilityRole="button" disabled={disabled} style={buttonStyle} {...props}>
      <Text style={styles.label}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    paddingVertical: spacing.lg,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: radii.full,
    backgroundColor: palette.forest600,
    boxShadow: `0 10px 15px -3px ${withOpacity(palette.forest700, 0.25)}`,
  },
  buttonDisabled: {
    backgroundColor: withOpacity(palette.forest600, 0.4),
    boxShadow: "none",
  },
  label: {
    fontSize: fontSizes.lg,
    fontWeight: fontWeights.semibold,
    color: palette.cream50,
  },
});
