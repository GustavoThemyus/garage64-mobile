import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";

import { useAuth } from "@/src/auth/AuthProvider";
import { MIN_PASSWORD } from "@/src/auth/validation";
import { ActionButton } from "@/src/components/ActionButton";
import { SectionCard } from "@/src/components/detail/SectionCard";
import { SegmentedControl } from "@/src/components/SegmentedControl";
import { spacing, typography } from "@/src/theme/tokens";
import { useTheme } from "@/src/theme/useTheme";
import { FormField } from "./FormField";
import { FormMessage } from "./FormMessage";
import { useSubmit } from "./useSubmit";

type Mode = "signIn" | "create";

const MODES: { id: Mode; label: string }[] = [
  { id: "signIn", label: "Sign in" },
  { id: "create", label: "Create account" },
];

export function GuestForm() {
  const theme = useTheme();
  const { actions } = useAuth();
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
        You are using Garage64 as a guest. With an account your builds follow you to other
        devices. Builds made as a guest come with you.
      </Text>
      <SegmentedControl options={MODES} value={mode} onChange={setMode} />

      <SectionCard title={creating ? "New account" : "Your account"}>
        <View style={styles.fields}>
          {creating ? (
            <FormField
              label="Name"
              value={name}
              onChangeText={setName}
              autoComplete="name"
              textContentType="name"
              autoCapitalize="words"
            />
          ) : null}
          <FormField
            label="E-mail"
            value={email}
            onChangeText={setEmail}
            autoComplete="email"
            textContentType="username"
            keyboardType="email-address"
            autoCapitalize="none"
          />
          <FormField
            label="Password"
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
              At least {MIN_PASSWORD} characters. There is no password recovery yet, so keep it
              somewhere safe.
            </Text>
          ) : null}
          <FormMessage error={error} done={done} />
          <ActionButton
            label={pending ? "Please wait" : creating ? "Create account" : "Sign in"}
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
