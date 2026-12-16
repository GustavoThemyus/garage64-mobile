import { router, Stack } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { AccountContent } from "@/src/components/account/AccountContent";
import { useI18n } from "@/src/i18n/LanguageProvider";
import { spacing, typography } from "@/src/theme/tokens";
import { useTheme } from "@/src/theme/useTheme";

// Modal do sistema: o header e o arrasto pra fechar são dele.
export default function AccountScreen() {
  const theme = useTheme();
  const { t } = useI18n();

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <Stack.Screen
        options={{
          headerRight: () => (
            <Pressable
              onPress={() => router.back()}
              hitSlop={8}
              accessibilityRole="button"
              style={styles.done}
            >
              <Text style={[styles.doneLabel, { color: theme.accentText }]}>{t.common.done}</Text>
            </Pressable>
          ),
        }}
      />
      <AccountContent />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  done: {
    paddingHorizontal: spacing.sm,
  },
  doneLabel: {
    ...typography.headline,
  },
});
