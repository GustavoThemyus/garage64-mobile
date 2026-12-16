import { StyleProp, StyleSheet, Text, ViewStyle } from "react-native";
import Animated, { AnimatedStyle } from "react-native-reanimated";

import { spacing, typography } from "@/src/theme/tokens";
import { useTheme } from "@/src/theme/useTheme";

type EmptyStateProps = {
  title: string;
  message?: string;
  style?: AnimatedStyle<StyleProp<ViewStyle>>;
};

export function EmptyState({ title, message, style }: EmptyStateProps) {
  const theme = useTheme();

  return (
    <Animated.View style={[styles.container, { backgroundColor: theme.background }, style]}>
      <Text style={[styles.title, { color: theme.textPrimary }]}>{title}</Text>
      {message ? (
        <Text style={[styles.message, { color: theme.textSecondary }]}>
          {message}
        </Text>
      ) : null}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: spacing.xl,
    gap: spacing.sm,
  },
  title: {
    ...typography.headline,
    textAlign: "center",
  },
  message: {
    ...typography.body,
    textAlign: "center",
  },
});
