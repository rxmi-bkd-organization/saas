import Svg, { Circle, Ellipse, Path } from "react-native-svg";

type TasbihProps = {
  size: number;
  color: string;
};

const BEADS = [
  { cx: 9.31, cy: 14.79 },
  { cx: 7.15, cy: 13.07 },
  { cx: 5.96, cy: 10.58 },
  { cx: 5.96, cy: 7.82 },
  { cx: 7.15, cy: 5.33 },
  { cx: 9.31, cy: 3.61 },
  { cx: 12, cy: 3 },
  { cx: 14.69, cy: 3.61 },
  { cx: 16.85, cy: 5.33 },
  { cx: 18.04, cy: 7.82 },
  { cx: 18.04, cy: 10.58 },
  { cx: 16.85, cy: 13.07 },
  { cx: 14.69, cy: 14.79 },
] as const;

export function Tasbih({ size, color }: TasbihProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
      <Circle cx={12} cy={9.2} r={6.2} fill="none" stroke={color} strokeWidth={0.5} />
      {BEADS.map((bead) => (
        <Circle key={`${bead.cx}-${bead.cy}`} cx={bead.cx} cy={bead.cy} r={1.15} />
      ))}
      <Ellipse cx={12} cy={16.3} rx={1.1} ry={1.7} />
      <Path d="M11.4 18.3h1.2l1.7 4.2h-4.6z" />
    </Svg>
  );
}
