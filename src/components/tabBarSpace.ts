import { Platform } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { spacing } from "@/src/theme/tokens";

export const TAB_BAR_HEIGHT = 64;
// distância das bordas, como na barra flutuante do iPhone
export const TAB_BAR_MARGIN = 21;

export function useTabBarOffset() {
  const { bottom } = useSafeAreaInsets();
  // no Android a área do sistema tem botões ou gesto, então a barra fica acima dela
  return Platform.OS === "android" ? bottom + TAB_BAR_MARGIN : TAB_BAR_MARGIN;
}

// A barra flutua sobre o conteúdo: este é o espaço que ela ocupa a partir da borda de baixo.
export function useTabBarSpace() {
  return TAB_BAR_HEIGHT + useTabBarOffset() + spacing.sm;
}
