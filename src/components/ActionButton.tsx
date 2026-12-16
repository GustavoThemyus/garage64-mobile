import { ReactNode } from "react";
import { Pressable, StyleSheet } from "react-native";
import Animated from "react-native-reanimated";

import { textTransition, viewTransition } from "@/src/components/motion/transitions";
import { radius, spacing, typography } from "@/src/theme/tokens";
import { useTheme } from "@/src/theme/useTheme";

type ActionButtonProps = {
  label: string;
  onPress: () => void;
  variant?: "primary" | "secondary";
  icon?: ReactNode;
  disabled?: boolean;
};

export function ActionButton({
  label,
  onPress,
  variant = "primary",
  icon,
  disabled = false,
}: ActionButtonProps) {
  const theme = useTheme();
  const primary = variant === "primary";

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={label}
    >
      {({ pressed }) => (
        <Animated.View
          style={[
            styles.button,
            {
              backgroundColor: primary ? theme.accent : theme.surfaceElevated,
              opacity: disabled ? 0.4 : pressed ? 0.85 : 1,
            },
            viewTransition,
          ]}
        >
          {icon}
          <Animated.Text
            style={[
              styles.label,
              { color: primary ? theme.onAccent : theme.textPrimary },
              textTransition,
            ]}
          >
            {label}
          </Animated.Text>
        </Animated.View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.sm,
    minHeight: 50,
    paddingHorizontal: spacing.xl,
    borderRadius: radius.pill,
  },
  label: {
    ...typography.headline,
  },
});
