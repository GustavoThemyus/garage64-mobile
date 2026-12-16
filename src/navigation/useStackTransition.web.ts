import type { StackNavigationOptions } from "expo-router/js-stack";

import { useTheme } from "@/src/theme/useTheme";

// Na web a pilha dá à tela minHeight 100% pra página rolar, mas o app trava a rolagem da página: sem isto a
// lista cresce até o conteúdo e não rola.
export const fitToWindow = { flex: 1, minHeight: 0, overflow: "hidden" } as const;

// A pilha não anima (ela faria isso em JavaScript): quem move a tela é PageSlide.web.tsx.
export function useStackTransition(): StackNavigationOptions {
  const theme = useTheme();

  return {
    animation: "none",
    gestureEnabled: false,
    headerMode: "screen",
    detachPreviousScreen: false,
    headerBackButtonDisplayMode: "minimal",
    cardOverlayEnabled: false,
    cardShadowEnabled: false,
    cardStyle: {
      ...fitToWindow,
      ...({ willChange: "transform" } as object),
      backgroundColor: theme.background,
      boxShadow: `-8px 0px 24px ${theme.edgeShadow}`,
    },
  };
}
