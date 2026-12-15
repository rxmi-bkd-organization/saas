import type { ReactNode } from "react";
import { StyleSheet, View } from "react-native";

import { palette, radii, spacing, withOpacity } from "@/shared/theme";

type CardProps = {
  children: ReactNode;
};

export function Card({ children }: CardProps) {
  return <View style={styles.card}>{children}</View>;
}

const styles = StyleSheet.create({
  card: {
    padding: spacing.lg,
    borderRadius: radii["3xl"],
    borderWidth: 4,
    borderColor: withOpacity(palette.gold300, 0.7),
    backgroundColor: palette.cream50,
  },
});
