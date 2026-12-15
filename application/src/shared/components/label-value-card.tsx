import { StyleSheet, Text, View } from "react-native";

import { Card } from "@/shared/components/card";
import { fontSizes, fontWeights, palette, spacing } from "@/shared/theme";

export type LabelValue = {
  label: string;
  value: string;
};

type LabelValueCardProps = {
  rows: LabelValue[];
};

export function LabelValueCard({ rows }: LabelValueCardProps) {
  return (
    <Card>
      {rows.map(({ label, value }, index) => {
        const isLast = index === rows.length - 1;
        const rowStyle = [styles.row, !isLast && styles.rowDivider];

        return (
          <View key={label} style={rowStyle}>
            <Text style={styles.label}>{label}</Text>
            <Text style={styles.value}>{value}</Text>
          </View>
        );
      })}
    </Card>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    paddingVertical: spacing.md,
  },
  rowDivider: {
    borderBottomWidth: 1,
    borderBottomColor: palette.cream200,
  },
  label: {
    flex: 1,
    fontSize: fontSizes.base,
    color: palette.inkMuted,
  },
  value: {
    fontSize: fontSizes.base,
    fontWeight: fontWeights.semibold,
    color: palette.forest800,
  },
});
