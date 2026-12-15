import Svg, { Circle, Path } from "react-native-svg";

import type { ReminderMoment } from "@/features/onboarding/models/reminder";
import { palette } from "@/shared/theme";

type ReminderIconProps = {
  moment: ReminderMoment;
};

const SIZE = 28;

function Sunrise() {
  return <Path d="M7 17a5 5 0 0 1 10 0M3 17h18M12 5v3M5.6 9.6l1.8 1.8M18.4 9.6l-1.8 1.8M7 20.5h10" />;
}

function Sun() {
  return (
    <>
      <Circle cx={12} cy={12} r={4} />
      <Path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M18.4 5.6 17 7M7 17l-1.4 1.4" />
    </>
  );
}

function Moon() {
  return <Path d="M19.5 14.5A8 8 0 1 1 9.5 4.5a6.5 6.5 0 0 0 10 10Z" />;
}

const ICONS: Record<ReminderMoment, () => React.JSX.Element> = {
  morning: Sunrise,
  lunchtime: Sun,
  evening: Moon,
};

export function ReminderIcon({ moment }: ReminderIconProps) {
  const Icon = ICONS[moment];

  return (
    <Svg
      width={SIZE}
      height={SIZE}
      viewBox="0 0 24 24"
      fill="none"
      stroke={palette.gold500}
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <Icon />
    </Svg>
  );
}
