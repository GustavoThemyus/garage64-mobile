import { router } from "expo-router";
import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

import { useAuth } from "@/src/auth/AuthProvider";
import { GuestForm } from "@/src/components/account/GuestForm";
import { ProfileForm } from "@/src/components/account/ProfileForm";
import { BottomSheet } from "@/src/components/BottomSheet";
import { EmptyState } from "@/src/components/EmptyState";
import { useI18n } from "@/src/i18n/LanguageProvider";
import { spacing, typography } from "@/src/theme/tokens";
import { useTheme } from "@/src/theme/useTheme";

// na web a tela pode ser aberta direto pela URL, sem nada atrás
function close() {
  if (router.canGoBack()) router.back();
  else router.replace("/");
}

export default function AccountScreen() {
  const theme = useTheme();
  const { status, account } = useAuth();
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
      {status === "unavailable" ? (
        <View style={styles.empty}>
          <EmptyState
            title={t.account.unavailableTitle}
            message={t.account.unavailableMessage}
          />
        </View>
      ) : status === "loading" ? (
        <View style={styles.empty}>
          <EmptyState title={t.account.loading} />
        </View>
      ) : (
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
        >
          {status === "member" && account ? (
            // a chave refaz os campos quando a conta muda
            <ProfileForm key={account.id} account={account} />
          ) : (
            <GuestForm />
          )}
        </ScrollView>
      )}
    </BottomSheet>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: spacing.lg,
  },
  title: {
    ...typography.headline,
    fontSize: 22,
  },
  done: {
    ...typography.headline,
  },
  empty: {
    height: 240,
  },
  scroll: {
    flexGrow: 0,
    flexShrink: 1,
  },
  content: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xxl,
  },
});
