import {
  Easing,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";

import { motion } from "@/src/theme/motion";

// A intensidade do clareado é o token cardPressOverlay.
const PRESS = {
  duration: motion.micro.duration,
  easing: Easing.bezier(...motion.micro.curve),
};

export function usePressHighlight() {
  const progress = useSharedValue(0);

  return {
    progress,
    onPressIn: () => {
      progress.value = withTiming(1, PRESS);
    },
    onPressOut: () => {
      progress.value = withTiming(0, PRESS);
    },
  };
}
