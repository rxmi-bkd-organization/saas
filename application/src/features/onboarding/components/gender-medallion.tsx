import { StyleSheet, View } from "react-native";
import Svg, { Circle, Path } from "react-native-svg";

import type { Gender } from "@/features/onboarding/models/gender";
import { gradients, palette, radii } from "@/shared/theme";

type GenderMedallionProps = {
  gender: Gender;
};

const MEDALLION_SIZE = 44;
const FIGURE_SIZE = 24;

function ManFigure() {
  return (
    <>
      <Circle cx={12} cy={8} r={4} />
      <Path d="M8 7c1-2 3-3 5-2.5 1.5.4 2.6 1.3 3 2.5" />
    </>
  );
}

function WomanFigure() {
  return (
    <>
      <Circle cx={12} cy={8.5} r={3.5} />
      <Path d="M6.5 13c-.6-1.2-1-2.6-1-4.5a6.5 6.5 0 0 1 13 0c0 1.9-.4 3.3-1 4.5" />
    </>
  );
}

export function GenderMedallion({ gender }: GenderMedallionProps) {
  return (
    <View style={styles.medallion}>
      <Svg
        width={FIGURE_SIZE}
        height={FIGURE_SIZE}
        viewBox="0 0 24 24"
        fill="none"
        stroke={palette.forest800}
        strokeWidth={1.6}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {gender === "man" ? <ManFigure /> : <WomanFigure />}
        <Path d="M4.5 20.5c.8-3.8 3.9-6 7.5-6s6.7 2.2 7.5 6" />
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  medallion: {
    width: MEDALLION_SIZE,
    height: MEDALLION_SIZE,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: radii.full,
    backgroundImage: gradients.gold,
  },
});
