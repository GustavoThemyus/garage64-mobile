import { useEffect, useRef } from "react";
import { StyleProp, ViewStyle } from "react-native";
import Animated, { Easing, useAnimatedStyle, useSharedValue, withTiming } from "react-native-reanimated";

import { motion } from "@/src/theme/motion";

export type TabPillProps = {
  index: number;
  width: number;
  reduce: boolean;
  style: StyleProp<ViewStyle>;
};

// Destaque que desliza até a aba escolhida.
export function TabPill({ index, width, reduce, style }: TabPillProps) {
  const x = useSharedValue(index * width);
  const placed = useRef(width);

  useEffect(() => {
    const target = index * width;
    // quando a largura muda a pílula só se posiciona
    if (reduce || placed.current !== width) {
      x.set(target);
      placed.current = width;
    } else {
      x.set(
        withTiming(target, {
          duration: motion.tabHighlight.duration,
          easing: Easing.bezier(...motion.tabHighlight.curve),
        }),
      );
    }
  }, [index, width, reduce, x]);

  const moving = useAnimatedStyle(() => ({ transform: [{ translateX: x.get() }] }));

  return <Animated.View testID="tab-highlight" style={[style, { width }, moving]} />;
}
