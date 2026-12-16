import { Pressable, StyleSheet } from "react-native";
import Animated from "react-native-reanimated";

import { radius } from "@/src/theme/tokens";
import { useTheme } from "@/src/theme/useTheme";
import { viewTransition } from "./motion/transitions";

type ToggleProps = {
  value: boolean;
  onChange: (value: boolean) => void;
  accessibilityLabel: string;
};

// Interruptor próprio: o do sistema não deixa escolher o tempo da bolinha.
export function Toggle({ value, onChange, accessibilityLabel }: ToggleProps) {
  const theme = useTheme();

  return (
    <Pressable
      onPress={() => onChange(!value)}
      hitSlop={8}
      accessibilityRole="switch"
      aria-checked={value}
      accessibilityLabel={accessibilityLabel}
    >
      <Animated.View
        style={[styles.track, { backgroundColor: value ? theme.accent : theme.track }, viewTransition]}
      >
        <Animated.View
          style={[
            styles.knob,
            { backgroundColor: theme.knob, transform: [{ translateX: value ? 20 : 0 }] },
            viewTransition,
          ]}
        />
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  track: {
    width: 51,
    height: 31,
    padding: 2,
    borderRadius: radius.pill,
  },
  knob: {
    width: 27,
    height: 27,
    borderRadius: radius.pill,
  },
});
