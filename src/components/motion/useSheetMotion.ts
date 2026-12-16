import { useEffect } from "react";
import { Easing, useAnimatedStyle, useSharedValue, withTiming } from "react-native-reanimated";

import { motion } from "@/src/theme/motion";

const timing = ({ duration, curve }: { duration: number; curve: readonly [number, number, number, number] }) => ({
  duration,
  easing: Easing.bezier(...curve),
});

// Subida da folha e escurecimento do fundo. `ready` é a folha já medida; `height` recebe a altura dela.
export function useSheetMotion(visible: boolean, ready: boolean, reduce: boolean, initialHeight: number) {
  const height = useSharedValue(initialHeight);
  // 0 é fora da tela, 1 é aberta
  const rise = useSharedValue(0);
  const dim = useSharedValue(0);

  useEffect(() => {
    if (!ready) return;
    if (visible) {
      rise.set(reduce ? 1 : withTiming(1, timing(motion.sheetRise)));
      dim.set(withTiming(1, timing(motion.sheetBackdrop)));
      return;
    }
    if (!reduce) rise.set(withTiming(0, timing(motion.sheetClose)));
    dim.set(withTiming(0, timing(motion.sheetClose)));
  }, [visible, ready, reduce, rise, dim]);

  const dimStyle = useAnimatedStyle(() => ({ opacity: dim.get() }));
  const riseStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: (1 - rise.get()) * height.get() }],
  }));

  return { dimStyle, riseStyle, setHeight: (value: number) => height.set(value) };
}
