import { router } from "expo-router";
import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { AccountContent } from "@/src/components/account/AccountContent";
import { BottomSheet } from "@/src/components/BottomSheet";
import { useI18n } from "@/src/i18n/LanguageProvider";
import { spacing, typography } from "@/src/theme/tokens";
import { useTheme } from "@/src/theme/useTheme";

// na web a tela pode ser aberta direto pela URL, sem nada atrás
function close() {
  if (router.canGoBack()) router.back();
  else router.replace("/");
}

// Android e web: folha do app sobre a tela de baixo. O iOS usa account.ios.tsx.
export default function AccountScreen() {
  const theme = useTheme();
  const { t } = useI18n();
  const [open, setOpen] = useState(true);

  return (
    <BottomSheet inline visible={open} onClose={() => setOpen(false)} onClosed={close}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.textPrimary }]}>{t.screens.account}</Text>
        <Pressable onPress={() => setOpen(false)} hitSlop={8} accessibilityRole="button">
          <Text style={[styles.done, { color: theme.accentText }]}>{t.common.done}</Text>
        </Pressable>
      </View>
      <AccountContent />
    </BottomSheet>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: spacing.lg,
    paddingBottom: 0,
  },
  title: {
    ...typography.headline,
    fontSize: 22,
  },
  done: {
    ...typography.headline,
  },
});
