import { StyleSheet, Text } from "react-native";

import { spacing, typography } from "@/src/theme/tokens";
import { useTheme } from "@/src/theme/useTheme";

export function FormMessage({ error, done }: { error: string | null; done: string | null }) {
  const theme = useTheme();
  if (!error && !done) return null;

  return (
    <Text
      accessibilityLiveRegion="polite"
      style={[styles.message, { color: error ? theme.negative : theme.positive }]}
    >
      {error ?? done}
    </Text>
  );
}

const styles = StyleSheet.create({
  message: {
    ...typography.label,
    paddingVertical: spacing.xs,
  },
});
