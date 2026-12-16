import { ReactNode } from "react";
import { StyleProp, View, ViewStyle } from "react-native";
import Animated from "react-native-reanimated";

import { radius } from "@/src/theme/tokens";
import { useTheme } from "@/src/theme/useTheme";

// Uma única animação pro grupo inteiro, rodando fora do JavaScript.
const PULSE = {
  animationName: { from: { opacity: 1 }, to: { opacity: 0.5 } },
  animationDuration: 800,
  animationIterationCount: "infinite",
  animationDirection: "alternate",
} as const;

export function SkeletonGroup({ style, children }: { style?: StyleProp<ViewStyle>; children: ReactNode }) {
  const theme = useTheme();

  return (
    <Animated.View
      style={[{ flex: 1, backgroundColor: theme.background }, style, PULSE]}
      accessibilityRole="progressbar"
      testID="skeleton"
    >
      {children}
    </Animated.View>
  );
}

// Um bloco cinza no lugar do que ainda vai chegar.
export function Bone({ style }: { style?: StyleProp<ViewStyle> }) {
  const theme = useTheme();

  return <View style={[{ backgroundColor: theme.surfaceElevated, borderRadius: radius.md }, style]} />;
}
