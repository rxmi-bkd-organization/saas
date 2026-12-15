import { router } from "expo-router";
import { useTranslation } from "react-i18next";
import { Pressable, type PressableProps, StyleSheet } from "react-native";
import Svg, { Path } from "react-native-svg";

import { palette, radii, withOpacity } from "@/shared/theme";

type BackButtonProps = Omit<PressableProps, "children" | "style">;

const SIZE = 44;
const ICON_SIZE = 20;

function goBack() {
  router.back();
}

export function BackButton({ onPress = goBack, ...props }: BackButtonProps) {
  const { t } = useTranslation();

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={t("common.back")}
      onPress={onPress}
      style={styles.button}
      {...props}
    >
      <Svg
        width={ICON_SIZE}
        height={ICON_SIZE}
        viewBox="0 0 24 24"
        fill="none"
        stroke={palette.cream50}
        strokeWidth={2}
      >
        <Path d="M15 5l-7 7 7 7" strokeLinecap="round" strokeLinejoin="round" />
      </Svg>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    width: SIZE,
    height: SIZE,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: radii.full,
    borderWidth: 1,
    borderColor: withOpacity(palette.cream50, 0.2),
    backgroundColor: withOpacity(palette.cream50, 0.1),
  },
});
