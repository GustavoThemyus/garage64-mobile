import type { StackCardStyleInterpolator, StackNavigationOptions } from "expo-router/js-stack";
import { Easing } from "react-native";
import { useReducedMotion } from "react-native-reanimated";

import { motion } from "@/src/theme/motion";
import { useTheme } from "@/src/theme/useTheme";

// A tela nova atravessa a largura inteira; a de baixo fica parada.
const slide: StackCardStyleInterpolator = ({ current, layouts }) => ({
  cardStyle: {
    transform: [
      {
        translateX: current.progress.interpolate({
          inputRange: [0, 1],
          outputRange: [layouts.screen.width, 0],
        }),
      },
    ],
  },
});

const spec = {
  animation: "timing" as const,
  config: { duration: motion.page.duration, easing: Easing.bezier(...motion.page.curve) },
};

// só a web precisa (useStackTransition.web.ts)
export const fitToWindow = {};

// Android: pilha em JavaScript, porque a nativa não deixa escolher duração nem curva.
export function useStackTransition(): StackNavigationOptions {
  const theme = useTheme();
  const reduce = useReducedMotion();

  return {
    animation: reduce ? "none" : "default",
    cardStyleInterpolator: reduce ? undefined : slide,
    transitionSpec: { open: spec, close: spec },
    gestureEnabled: false,
    headerMode: "screen",
    detachPreviousScreen: false,
    headerBackButtonDisplayMode: "minimal",
    cardOverlayEnabled: false,
    cardShadowEnabled: false,
    cardStyle: {
      backgroundColor: theme.background,
      boxShadow: `-8px 0px 24px ${theme.edgeShadow}`,
    },
  };
}
