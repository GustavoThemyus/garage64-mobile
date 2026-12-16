import { View } from "react-native";

import { motion } from "@/src/theme/motion";
import { transition } from "./motion/css";
import type { TabPillProps } from "./TabPill";

// Versão web de TabPill.tsx, com transição CSS.
export function TabPill({ index, width, reduce, style }: TabPillProps) {
  return (
    <View
      testID="tab-highlight"
      style={[
        style,
        { width, transform: [{ translateX: index * width }] },
        !reduce && transition("transform", motion.tabHighlight),
      ]}
    />
  );
}
