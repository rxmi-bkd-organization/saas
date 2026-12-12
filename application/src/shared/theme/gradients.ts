import { palette } from "./colors";

export const gradients = {
  forest: `linear-gradient(to bottom, ${palette.forest600}, ${palette.forest700}, ${palette.forest800})`,
  cream: `linear-gradient(to bottom, ${palette.cream50}, ${palette.cream100})`,
  gold: `linear-gradient(to bottom, ${palette.gold300}, ${palette.gold400}, ${palette.gold500})`,
} as const;
