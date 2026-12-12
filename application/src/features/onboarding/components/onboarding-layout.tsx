import type { ReactNode } from "react";
import { StyleSheet, View, useWindowDimensions } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Ornament } from "@/shared/components/ornament";
import { gradients, palette, spacing } from "@/shared/theme";

type CornerOrnamentProps = {
  // Size of the ornament, as a fraction of the smaller window dimension.
  size: number;
  // Offsets from each edge, as fractions of the ornament's own size. Negative values push it off screen.
  // An edge left out is not set; 0 is a valid offset.
  top?: number;
  right?: number;
  bottom?: number;
  left?: number;
};

type OnboardingLayoutProps = {
  children: ReactNode;
};

const TOP_RIGHT_SIZE_RATIO = 0.65;
const TOP_RIGHT_OFFSET_RATIOS = { top: -0.3, right: -0.35 };

const BOTTOM_LEFT_SIZE_RATIO = 0.75;
const BOTTOM_LEFT_OFFSET_RATIOS = { bottom: -0.35, left: -0.4 };

function CornerOrnament({ size, top, right, bottom, left }: CornerOrnamentProps) {
  const { width, height } = useWindowDimensions();
  const ornamentSize = Math.min(width, height) * size;
  const toOffset = (ratio?: number) => (ratio === undefined ? undefined : ratio * ornamentSize);

  const positionStyle = {
    top: toOffset(top),
    right: toOffset(right),
    bottom: toOffset(bottom),
    left: toOffset(left),
  };

  const style = [styles.ornament, positionStyle];
  return <Ornament size={ornamentSize} color={palette.gold300} opacity={0.15} style={style} />;
}

export function OnboardingLayout({ children }: OnboardingLayoutProps) {
  const insets = useSafeAreaInsets();
  const safeAreaPadding = { paddingTop: insets.top + spacing.xs, paddingBottom: insets.bottom + spacing.sm };
  const bodyStyle = [styles.body, safeAreaPadding];

  return (
    <View style={styles.screen}>
      <CornerOrnament size={TOP_RIGHT_SIZE_RATIO} {...TOP_RIGHT_OFFSET_RATIOS} />
      <CornerOrnament size={BOTTOM_LEFT_SIZE_RATIO} {...BOTTOM_LEFT_OFFSET_RATIOS} />
      <View style={bodyStyle}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundImage: gradients.forest,
  },
  ornament: {
    position: "absolute",
  },
  body: {
    flex: 1,
    paddingHorizontal: spacing.xl,
  },
});
