import { Pressable, StyleSheet, Text, View } from "react-native";
import Animated from "react-native-reanimated";

import { radius, spacing, typography } from "@/src/theme/tokens";
import { textTransition, viewTransition } from "@/src/components/motion/transitions";
import { useTheme } from "@/src/theme/useTheme";

type OptionCardGroupProps<T extends string> = {
  title: string;
  options: { id: T; title: string; hint: string }[];
  value: T;
  onChange: (id: T) => void;
};

// Escolha única em cartões com título, explicação e marcador à direita.
export function OptionCardGroup<T extends string>({
  title,
  options,
  value,
  onChange,
}: OptionCardGroupProps<T>) {
  const theme = useTheme();

  return (
    <View style={[styles.card, { backgroundColor: theme.surface }]} accessibilityRole="radiogroup">
      <Text style={[styles.heading, { color: theme.textPrimary }]}>{title}</Text>
      {options.map((option) => {
        const selected = option.id === value;
        return (
          <Pressable
            key={option.id}
            onPress={() => onChange(option.id)}
            accessibilityRole="radio"
            aria-checked={selected}
            accessibilityLabel={`${option.title}, ${option.hint}`}
          >
            <Animated.View
              style={[
                styles.option,
                {
                  backgroundColor: selected ? theme.surface : theme.surfaceElevated,
                  borderColor: selected ? theme.accentText : theme.surfaceElevated,
                },
                viewTransition,
              ]}
            >
            <View style={styles.text}>
              <Animated.Text
                style={[
                  styles.title,
                  { color: selected ? theme.textPrimary : theme.textSecondary },
                  textTransition,
                ]}
              >
                {option.title}
              </Animated.Text>
              <Text style={[styles.hint, { color: theme.textSecondary }]}>{option.hint}</Text>
            </View>
            <View
              style={[styles.radio, { borderColor: selected ? theme.accentText : theme.border }]}
            >
              {selected ? (
                <View style={[styles.dot, { backgroundColor: theme.accentText }]} />
              ) : null}
            </View>
            </Animated.View>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: radius.lg,
    borderCurve: "continuous",
    padding: spacing.lg,
    gap: spacing.md,
  },
  heading: {
    ...typography.headline,
    fontSize: 20,
  },
  option: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    borderWidth: 2,
    borderRadius: radius.lg,
    borderCurve: "continuous",
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  text: {
    flex: 1,
    gap: 2,
  },
  title: {
    ...typography.headline,
  },
  hint: {
    ...typography.label,
    fontWeight: "400",
  },
  radio: {
    width: 26,
    height: 26,
    borderRadius: radius.pill,
    borderWidth: 2,
    alignItems: "center",
    justifyContent: "center",
  },
  dot: {
    width: 14,
    height: 14,
    borderRadius: radius.pill,
  },
});
