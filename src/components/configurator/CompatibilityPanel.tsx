import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";

import { useI18n } from "@/src/i18n/LanguageProvider";
import type { WarningParams } from "@/src/i18n/en";
import { radius, spacing, typography } from "@/src/theme/tokens";
import { useTheme } from "@/src/theme/useTheme";
import { BuildWarning } from "@/src/types/build";

type CompatibilityPanelProps = {
  warnings: BuildWarning[];
  params: WarningParams;
};

export function CompatibilityPanel({ warnings, params }: CompatibilityPanelProps) {
  const theme = useTheme();
  const { t } = useI18n();
  const compatible = warnings.length === 0;
  const tone = compatible ? theme.positive : theme.negative;

  return (
    <View
      style={[styles.panel, { backgroundColor: theme.surface, borderColor: tone }]}
      accessibilityRole="alert"
    >
      <View style={styles.header}>
        <Ionicons
          name={compatible ? "checkmark-circle" : "warning"}
          size={22}
          color={tone}
        />
        <Text style={[styles.title, { color: theme.textPrimary }]}>
          {compatible ? t.configurator.compatibleTitle : t.configurator.warningsTitle}
        </Text>
      </View>
      {compatible ? (
        <Text style={[styles.message, { color: theme.textSecondary }]}>
          {t.configurator.compatibleMessage}
        </Text>
      ) : (
        warnings.map((warning) => (
          <Text
            key={warning.code}
            style={[styles.message, { color: theme.textPrimary }]}
          >
            {`• ${t.warnings[warning.code](params)}`}
          </Text>
        ))
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  panel: {
    borderRadius: radius.lg,
    borderCurve: "continuous",
    borderWidth: 1,
    padding: spacing.lg,
    gap: spacing.sm,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
  },
  title: {
    ...typography.headline,
  },
  message: {
    ...typography.body,
  },
});
