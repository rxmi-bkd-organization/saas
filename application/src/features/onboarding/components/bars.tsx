import Svg, { Rect } from "react-native-svg";

import { palette } from "@/shared/theme";

type BarsProps = {
  // How many of the three bars are filled.
  filled: 1 | 2 | 3;
};

const SIZE = 24;
const DIM_OPACITY = 0.25;

export function Bars({ filled }: BarsProps) {
  const secondOpacity = filled >= 2 ? 1 : DIM_OPACITY;
  const thirdOpacity = filled >= 3 ? 1 : DIM_OPACITY;

  return (
    <Svg width={SIZE} height={SIZE} viewBox="0 0 24 24" fill={palette.gold500}>
      <Rect x={4} y={14} width={4} height={6} rx={1} />
      <Rect x={10} y={9} width={4} height={11} rx={1} opacity={secondOpacity} />
      <Rect x={16} y={4} width={4} height={16} rx={1} opacity={thirdOpacity} />
    </Svg>
  );
}
