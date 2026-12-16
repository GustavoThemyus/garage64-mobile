import { useEffect } from "react";
import { Easing, useAnimatedStyle, useSharedValue, withTiming } from "react-native-reanimated";

import { motion } from "@/src/theme/motion";
import { getActiveTab, hasSwitchedTabs, onTabChange, TabName } from "./activeTab";

// Estilo do conteúdo (sem o header) na troca de aba. Vai direto no componente de rolagem: embrulhar a lista
// quebraria o título grande do iOS. Com "reduzir movimento" o próprio Reanimated pula a animação.
export function useTabEnter(tab: TabName) {
  const progress = useSharedValue(hasSwitchedTabs() ? 0 : 1);

  useEffect(() => {
    function update() {
      if (getActiveTab() !== tab) {
        // a aba escondida já fica no ponto de partida, pra não piscar pronta ao voltar
        progress.set(0);
      } else {
        progress.set(
          withTiming(1, {
            duration: motion.tabEnter.duration,
            easing: Easing.bezier(...motion.tabEnter.curve),
          }),
        );
      }
    }
    update();
    return onTabChange(update);
  }, [tab, progress]);

  return useAnimatedStyle(() => ({
    opacity: progress.get(),
    transform: [{ translateY: (1 - progress.get()) * motion.tabEnter.rise }],
  }));
}
