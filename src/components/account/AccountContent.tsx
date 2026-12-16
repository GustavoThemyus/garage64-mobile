import { ScrollView, StyleSheet, View } from "react-native";

import { useAuth } from "@/src/auth/AuthProvider";
import { EmptyState } from "@/src/components/EmptyState";
import { AccountSkeleton } from "@/src/components/skeleton/screens";
import { useI18n } from "@/src/i18n/LanguageProvider";
import { spacing } from "@/src/theme/tokens";
import { GuestForm } from "./GuestForm";
import { ProfileForm } from "./ProfileForm";

// Miolo da tela Account, igual na folha do app e na modal do iOS.
export function AccountContent() {
  const { status, account } = useAuth();
  const { t } = useI18n();

  if (status === "unavailable") {
    return (
      <View style={styles.empty}>
        <EmptyState title={t.account.unavailableTitle} message={t.account.unavailableMessage} />
      </View>
    );
  }
  if (status === "loading") return <AccountSkeleton />;

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
      contentInsetAdjustmentBehavior="automatic"
      automaticallyAdjustKeyboardInsets
    >
      {status === "member" && account ? (
        // a chave refaz os campos quando a conta muda
        <ProfileForm key={account.id} account={account} />
      ) : (
        <GuestForm />
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  empty: {
    height: 240,
  },
  scroll: {
    flexGrow: 0,
    flexShrink: 1,
  },
  content: {
    width: "100%",
    maxWidth: 560,
    alignSelf: "center",
    padding: spacing.lg,
    paddingBottom: spacing.xxl,
  },
});
