import { useEffect } from "react";
import { Easing, useAnimatedStyle, useSharedValue, withTiming } from "react-native-reanimated";

import { motion } from "@/src/theme/motion";
import { hasSwitchedTabs, TabName, useIsActiveTab } from "./activeTab";
import { useReduceMotion } from "./useReduceMotion";

// Estilo do conteúdo (sem o header) na troca de aba. Vai direto no componente de rolagem: embrulhar a lista
// quebraria o título grande do iOS.
export function useTabEnter(tab: TabName) {
  const isActive = useIsActiveTab(tab);
  const reduce = useReduceMotion();
  const progress = useSharedValue(hasSwitchedTabs() ? 0 : 1);

  useEffect(() => {
    if (reduce) {
      progress.value = 1;
    } else if (!isActive) {
      // a aba escondida já fica no ponto de partida, pra não piscar pronta ao voltar
      progress.value = 0;
    } else {
      progress.value = withTiming(1, {
        duration: motion.tabEnter.duration,
        easing: Easing.bezier(...motion.tabEnter.curve),
      });
    }
  }, [isActive, reduce, progress]);

  return useAnimatedStyle(() => ({
    opacity: progress.value,
    transform: [{ translateY: (1 - progress.value) * motion.tabEnter.rise }],
  }));
}
