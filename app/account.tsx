import { router, Stack } from "expo-router";
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text } from "react-native";

import { useAuth } from "@/src/auth/AuthProvider";
import { GuestForm } from "@/src/components/account/GuestForm";
import { ProfileForm } from "@/src/components/account/ProfileForm";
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

  return (
    <>
      <Stack.Screen
        options={{
          headerRight: () => (
            <Pressable onPress={close} hitSlop={8} accessibilityRole="button" style={styles.done}>
              <Text style={[styles.doneLabel, { color: theme.accentText }]}>{t.common.done}</Text>
            </Pressable>
          ),
        }}
      />
      {status === "unavailable" ? (
        <EmptyState
          title={t.account.unavailableTitle}
          message={t.account.unavailableMessage}
        />
      ) : status === "loading" ? (
        <EmptyState title={t.account.loading} />
      ) : (
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : undefined}
          style={[styles.container, { backgroundColor: theme.background }]}
        >
          <ScrollView
            contentContainerStyle={styles.content}
            keyboardShouldPersistTaps="handled"
            contentInsetAdjustmentBehavior="automatic"
          >
            {status === "member" && account ? (
              // a chave refaz os campos quando a conta muda
              <ProfileForm key={account.id} account={account} />
            ) : (
              <GuestForm />
            )}
          </ScrollView>
        </KeyboardAvoidingView>
      )}
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    width: "100%",
    maxWidth: 560,
    alignSelf: "center",
    padding: spacing.lg,
    paddingBottom: spacing.xxl,
  },
  done: {
    paddingHorizontal: spacing.sm,
  },
  doneLabel: {
    ...typography.headline,
  },
});
