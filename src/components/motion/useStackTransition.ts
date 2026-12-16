import type { StackCardStyleInterpolator, StackNavigationOptions } from "expo-router/js-stack";
import { Easing, Platform } from "react-native";

import { motion } from "@/src/theme/motion";
import { useTheme } from "@/src/theme/useTheme";
import { useReduceMotion } from "./useReduceMotion";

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

// Pilha em JavaScript: a nativa não deixa escolher duração nem curva.
export function useStackTransition(): StackNavigationOptions {
  const theme = useTheme();
  const reduce = useReduceMotion();

  return {
    animation: reduce ? "none" : "default",
    cardStyleInterpolator: reduce ? undefined : slide,
    transitionSpec: { open: spec, close: spec },
    gestureEnabled: Platform.OS === "ios",
    gestureDirection: "horizontal",
    headerMode: "screen",
    headerBackButtonDisplayMode: "minimal",
    cardOverlayEnabled: false,
    cardShadowEnabled: false,
    cardStyle: {
      backgroundColor: theme.background,
      boxShadow: `-8px 0px 24px ${theme.edgeShadow}`,
    },
  };
}
