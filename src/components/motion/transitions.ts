import type { TextStyle } from "react-native";
import type { CSSTransitionProperties } from "react-native-reanimated";

import { motion } from "@/src/theme/motion";

// Transições no estilo do CSS (Reanimated 4): valem em componentes Animated quando o valor do estilo muda.
// "ease" é a curva motion.micro escrita por nome.
const micro = {
  transitionDuration: motion.micro.duration,
  transitionTimingFunction: "ease",
} as const;

export const viewTransition: CSSTransitionProperties = {
  ...micro,
  transitionProperty: ["backgroundColor", "borderColor", "opacity", "transform"],
};

export const textTransition: CSSTransitionProperties<TextStyle> = {
  ...micro,
  transitionProperty: ["color"],
};
