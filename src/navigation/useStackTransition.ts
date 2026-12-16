import type { StackCardStyleInterpolator, StackNavigationOptions } from "expo-router/js-stack";
import { Easing, Platform } from "react-native";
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

// Na web a pilha dá à tela minHeight 100% pra página rolar, mas o app trava a rolagem da página: sem isto a
// lista cresce até o conteúdo e não rola.
export const fitToWindow = { flex: 1, minHeight: 0, overflow: "hidden" } as const;

// Pilha em JavaScript: a nativa não deixa escolher duração nem curva.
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
      ...fitToWindow,
      ...(Platform.OS === "web" && ({ willChange: "transform" } as object)),
      backgroundColor: theme.background,
      boxShadow: `-8px 0px 24px ${theme.edgeShadow}`,
    },
  };
}
