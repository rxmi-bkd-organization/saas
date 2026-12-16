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
};

export function TextInput({ label, error, style, ...props }: TextInputProps) {
  const inputStyle = [styles.input, error ? styles.inputError : null, style];

  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <NativeTextInput
        placeholderTextColor={palette.inkMuted}
        selectionColor={palette.gold500}
        accessibilityLabel={label}
        {...props}
        style={inputStyle}
      />
      {error ? <Text style={styles.error}>{error}</Text> : null}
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
  inputError: {
    borderColor: palette.danger400,
  },
  error: {
    fontSize: fontSizes.sm,
    color: palette.danger300,
  },
});
