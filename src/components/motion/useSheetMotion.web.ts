import { motion } from "@/src/theme/motion";
import { transition } from "./css";
import { useShownAfterPaint } from "./useShownAfterPaint";

// Versão web de useSheetMotion.ts, com transição CSS. A altura não importa: o deslocamento é em porcentagem.
export function useSheetMotion(visible: boolean, ready: boolean, reduce: boolean, _initialHeight: number) {
  const shown = useShownAfterPaint(visible && ready);

  return {
    dimStyle: {
      opacity: shown ? 1 : 0,
      ...transition("opacity", shown ? motion.sheetBackdrop : motion.sheetClose),
    },
    riseStyle: reduce
      ? { opacity: ready ? 1 : 0 }
      : {
          transform: [{ translateY: shown ? "0%" : "100%" }],
          ...transition("transform", shown ? motion.sheetRise : motion.sheetClose),
        },
    setHeight: (_value: number) => {},
  };
}
