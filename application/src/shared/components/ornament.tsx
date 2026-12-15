import { type StyleProp, type ViewStyle } from "react-native";
import Svg, { Circle, Path, Rect } from "react-native-svg";

import { palette } from "@/shared/theme";

type OrnamentProps = {
  size: number;
  color?: string;
  opacity?: number;
  style?: StyleProp<ViewStyle>;
};

const RAYS = "M100 4v26M100 170v26M4 100h26M170 100h26M32 32l18 18M150 150l18 18M168 32l-18 18M50 150l-18 18";

export function Ornament({ size, color = palette.gold400, opacity = 1, style }: OrnamentProps) {
  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      fill="none"
      stroke={color}
      strokeWidth={1}
      opacity={opacity}
      style={style}
      pointerEvents="none"
    >
      <Circle cx={100} cy={100} r={96} />
      <Circle cx={100} cy={100} r={80} strokeDasharray="2 4" />
      <Circle cx={100} cy={100} r={22} />
      <Rect x={50} y={50} width={100} height={100} />
      <Rect x={50} y={50} width={100} height={100} transform="rotate(45 100 100)" />
      <Rect x={68} y={68} width={64} height={64} transform="rotate(22.5 100 100)" />
      <Rect x={68} y={68} width={64} height={64} transform="rotate(67.5 100 100)" />
      <Path d={RAYS} />
    </Svg>
  );
}
