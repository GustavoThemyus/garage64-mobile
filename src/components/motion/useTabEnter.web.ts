import { useSyncExternalStore } from "react";
import { useReducedMotion } from "react-native-reanimated";

import { motion } from "@/src/theme/motion";
import { getActiveTab, hasSwitchedTabs, onTabChange, TabName } from "./activeTab";
import { transition } from "./css";
import { useShownAfterPaint } from "./useShownAfterPaint";

// Versão web de useTabEnter.ts, com transição CSS.
export function useTabEnter(tab: TabName): object {
  const active = useSyncExternalStore(onTabChange, () => getActiveTab() === tab);
  const reduce = useReducedMotion();
  const shown = useShownAfterPaint(active, !hasSwitchedTabs());

  if (reduce) return {};
  return {
    opacity: shown ? 1 : 0,
    transform: [{ translateY: shown ? 0 : motion.tabEnter.rise }],
    // a aba que sai volta ao ponto de partida na hora
    ...(shown && transition("opacity, transform", motion.tabEnter)),
  };
}
