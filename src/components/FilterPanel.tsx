import { ReactNode } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

import { BottomSheet } from "@/src/components/BottomSheet";
import { useI18n } from "@/src/i18n/LanguageProvider";
import { radius, spacing, typography } from "@/src/theme/tokens";
import { useTheme } from "@/src/theme/useTheme";

type FilterPanelProps = {
  isOpen: boolean;
  onClose: () => void;
  onClear: () => void;
  canClear: boolean;
  doneLabel: string;
  children: ReactNode;
};

export function FilterPanel({
  isOpen,
  onClose,
  onClear,
  canClear,
  doneLabel,
  children,
}: FilterPanelProps) {
  const theme = useTheme();
  const { t } = useI18n();

  return (
    <BottomSheet visible={isOpen} onClose={onClose}>
          <ScrollView
            style={styles.scroll}
            contentContainerStyle={styles.scrollContent}
            bounces={false}
          >
            {children}
          </ScrollView>

          <View style={styles.footer}>
            <Pressable
              onPress={onClear}
              disabled={!canClear}
              accessibilityRole="button"
              accessibilityLabel={t.filters.clearAll}
              style={{ opacity: canClear ? 1 : 0.4 }}
            >
              <Text style={[styles.clearText, { color: theme.accentText }]}>
                {t.filters.clearAll}
              </Text>
            </Pressable>

            <Pressable
              onPress={onClose}
              accessibilityRole="button"
              style={[styles.doneButton, { backgroundColor: theme.accent }]}
            >
              <Text style={[styles.doneText, { color: theme.onAccent }]}>
                {doneLabel}
              </Text>
            </Pressable>
          </View>
    </BottomSheet>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flexGrow: 0,
    flexShrink: 1,
  },
  scrollContent: {
    padding: spacing.lg,
    paddingBottom: spacing.sm,
  },
  footer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: spacing.md,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.sm,
  },
  clearText: {
    ...typography.headline,
  },
  doneButton: {
    borderRadius: radius.pill,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  doneText: {
    ...typography.headline,
  },
});
