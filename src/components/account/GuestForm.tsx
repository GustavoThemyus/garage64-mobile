import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";

import { useAuth } from "@/src/auth/AuthProvider";
import { MIN_PASSWORD } from "@/src/auth/validation";
import { ActionButton } from "@/src/components/ActionButton";
import { SectionCard } from "@/src/components/detail/SectionCard";
import { SegmentedControl } from "@/src/components/SegmentedControl";
import { useI18n } from "@/src/i18n/LanguageProvider";
import { spacing, typography } from "@/src/theme/tokens";
import { useTheme } from "@/src/theme/useTheme";
import { FormField } from "./FormField";
import { FormMessage } from "./FormMessage";
import { useSubmit } from "./useSubmit";

type Mode = "signIn" | "create";

export function GuestForm() {
  const theme = useTheme();
  const { actions } = useAuth();
  const { t } = useI18n();
  const modes: { id: Mode; label: string }[] = [
    { id: "signIn", label: t.account.signIn },
    { id: "create", label: t.account.create },
  ];
  const { pending, error, done, submit } = useSubmit();
  const [mode, setMode] = useState<Mode>("signIn");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const creating = mode === "create";

  const send = () =>
    submit(() =>
      creating
        ? actions.createAccount(name, email, password)
        : actions.signIn(email, password),
    );

  return (
    <View style={styles.container}>
      <Text style={[styles.intro, { color: theme.textSecondary }]}>
        {t.account.guestIntro}
      </Text>
      <SegmentedControl options={modes} value={mode} onChange={setMode} />

      <SectionCard title={creating ? t.account.newAccount : t.account.yourAccount}>
        <View style={styles.fields}>
          {creating ? (
            <FormField
              label={t.account.name}
              value={name}
              onChangeText={setName}
              autoComplete="name"
              textContentType="name"
              autoCapitalize="words"
            />
          ) : null}
          <FormField
            label={t.account.email}
            value={email}
            onChangeText={setEmail}
            autoComplete="email"
            textContentType="username"
            keyboardType="email-address"
            autoCapitalize="none"
          />
          <FormField
            label={t.account.password}
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            autoCapitalize="none"
            autoComplete={creating ? "new-password" : "current-password"}
            textContentType={creating ? "newPassword" : "password"}
            onSubmitEditing={send}
          />
          {creating ? (
            <Text style={[styles.hint, { color: theme.textSecondary }]}>
              {t.account.passwordHint(MIN_PASSWORD)}
            </Text>
          ) : null}
          <FormMessage error={error} done={done} />
          <ActionButton
            label={pending ? t.common.wait : creating ? t.account.create : t.account.signIn}
            onPress={send}
            disabled={pending}
          />
        </View>
      </SectionCard>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: spacing.xl,
  },
  intro: {
    ...typography.body,
  },
  fields: {
    gap: spacing.md,
    paddingVertical: spacing.md,
  },
  hint: {
    ...typography.caption,
  },
});
