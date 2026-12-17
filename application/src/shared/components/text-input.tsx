import {
  TextInput as NativeTextInput,
  type TextInputProps as NativeTextInputProps,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { fontSizes, fontWeights, palette, radii, spacing, withOpacity } from "@/shared/theme";

type TextInputProps = NativeTextInputProps & {
  label: string;
  error?: string;
  // "dark" is for the deep green pages, "light" for the cream ones.
  surface?: "dark" | "light";
};

export function TextInput({ label, error, surface = "dark", style, ...props }: TextInputProps) {
  const isLight = surface === "light";
  const labelStyle = [styles.label, isLight ? styles.labelLight : null];
  const inputStyle = [styles.input, isLight ? styles.inputLight : null, error ? styles.inputError : null, style];
  const errorStyle = [styles.error, isLight ? styles.errorLight : null];

  return (
    <View style={styles.field}>
      <Text style={labelStyle}>{label}</Text>
      <NativeTextInput
        placeholderTextColor={palette.inkMuted}
        selectionColor={palette.gold500}
        accessibilityLabel={label}
        {...props}
        style={inputStyle}
      />
      {error ? <Text style={errorStyle}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  field: {
    gap: spacing["2xs"],
  },
  label: {
    paddingLeft: spacing.xs,
    fontSize: fontSizes.sm,
    fontWeight: fontWeights.medium,
    color: withOpacity(palette.cream50, 0.85),
  },
  labelLight: {
    color: palette.ink,
  },
  input: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderRadius: radii["2xl"],
    borderWidth: 2,
    borderColor: "transparent",
    backgroundColor: palette.cream100,
    fontSize: fontSizes.lg,
    color: palette.ink,
  },
  inputLight: {
    borderColor: palette.cream200,
    backgroundColor: palette.white,
  },
  inputError: {
    borderColor: palette.danger400,
  },
  error: {
    fontSize: fontSizes.sm,
    color: palette.danger300,
  },
  errorLight: {
    color: palette.danger600,
  },
});
