import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";

import { useAuth } from "@/src/auth/AuthProvider";
import { Account } from "@/src/auth/types";
import { ActionButton } from "@/src/components/ActionButton";
import { SectionCard } from "@/src/components/detail/SectionCard";
import { useI18n } from "@/src/i18n/LanguageProvider";
import { spacing, typography } from "@/src/theme/tokens";
import { useTheme } from "@/src/theme/useTheme";
import { confirmDestructive } from "@/src/utils/confirm";
import { Avatar } from "./Avatar";
import { FormField } from "./FormField";
import { FormMessage } from "./FormMessage";
import { pickAvatar } from "./pickAvatar";
import { useSubmit } from "./useSubmit";

export function ProfileForm({ account }: { account: Account }) {
  const theme = useTheme();
  const { actions } = useAuth();
  const { t } = useI18n();
  const photo = useSubmit();
  const profile = useSubmit();
  const mail = useSubmit();
  const secret = useSubmit();
  const session = useSubmit();

  const [name, setName] = useState(account.name);
  const [email, setEmail] = useState(account.email);
  const [emailPassword, setEmailPassword] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");

  const choosePhoto = () =>
    photo.submit(async () => {
      const image = await pickAvatar();
      if (image) await actions.setAvatar(image);
    });

  const saveEmail = async () => {
    const saved = await mail.submit(
      () => actions.changeEmail(email, emailPassword),
      t.account.emailUpdated,
    );
    if (saved) setEmailPassword("");
  };

  const savePassword = async () => {
    const saved = await secret.submit(
      () => actions.changePassword(currentPassword, newPassword),
      t.account.passwordUpdated,
    );
    if (saved) {
      setCurrentPassword("");
      setNewPassword("");
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Avatar account={account} size={104} />
        <Text style={[styles.name, { color: theme.textPrimary }]}>{account.name}</Text>
        <Text style={[styles.email, { color: theme.textSecondary }]}>{account.email}</Text>
      </View>

      <SectionCard title={t.account.photo}>
        <View style={styles.fields}>
          <ActionButton
            label={
              photo.pending
                ? t.common.wait
                : account.avatarUrl
                  ? t.account.changePhoto
                  : t.account.choosePhoto
            }
            onPress={choosePhoto}
            disabled={photo.pending}
            variant="secondary"
          />
          {account.avatarUrl ? (
            <ActionButton
              label={t.account.removePhoto}
              onPress={() => photo.submit(actions.removeAvatar)}
              disabled={photo.pending}
              variant="secondary"
            />
          ) : null}
          <Text style={[styles.hint, { color: theme.textSecondary }]}>
            {t.account.photoHint}
          </Text>
          <FormMessage error={photo.error} done={photo.done} />
        </View>
      </SectionCard>

      <SectionCard title={t.account.name}>
        <View style={styles.fields}>
          <FormField
            label={t.account.name}
            value={name}
            onChangeText={setName}
            autoComplete="name"
            textContentType="name"
            autoCapitalize="words"
          />
          <FormMessage error={profile.error} done={profile.done} />
          <ActionButton
            label={t.account.saveName}
            onPress={() => profile.submit(() => actions.changeName(name), t.account.nameUpdated)}
            disabled={profile.pending || name.trim() === account.name}
          />
        </View>
      </SectionCard>

      <SectionCard title={t.account.email}>
        <View style={styles.fields}>
          <FormField
            label={t.account.newEmail}
            value={email}
            onChangeText={setEmail}
            autoComplete="email"
            textContentType="emailAddress"
            keyboardType="email-address"
            autoCapitalize="none"
          />
          <FormField
            label={t.account.currentPassword}
            value={emailPassword}
            onChangeText={setEmailPassword}
            secureTextEntry
            autoCapitalize="none"
            autoComplete="current-password"
            textContentType="password"
          />
          <FormMessage error={mail.error} done={mail.done} />
          <ActionButton
            label={t.account.changeEmail}
            onPress={saveEmail}
            disabled={mail.pending || !emailPassword || email.trim() === account.email}
          />
        </View>
      </SectionCard>

      <SectionCard title={t.account.password}>
        <View style={styles.fields}>
          <FormField
            label={t.account.currentPassword}
            value={currentPassword}
            onChangeText={setCurrentPassword}
            secureTextEntry
            autoCapitalize="none"
            autoComplete="current-password"
            textContentType="password"
          />
          <FormField
            label={t.account.newPassword}
            value={newPassword}
            onChangeText={setNewPassword}
            secureTextEntry
            autoCapitalize="none"
            autoComplete="new-password"
            textContentType="newPassword"
          />
          <FormMessage error={secret.error} done={secret.done} />
          <ActionButton
            label={t.account.changePassword}
            onPress={savePassword}
            disabled={secret.pending || !currentPassword || !newPassword}
          />
        </View>
      </SectionCard>

      <View style={styles.fields}>
        <FormMessage error={session.error} done={session.done} />
        <ActionButton
          label={t.account.signOut}
          onPress={() => session.submit(actions.signOut)}
          disabled={session.pending}
          variant="secondary"
        />
        <ActionButton
          label={t.account.deleteAccount}
          onPress={() =>
            confirmDestructive(
              t.account.deleteAccount,
              t.account.deleteMessage,
              t.common.delete,
              t.common.cancel,
              () => session.submit(actions.deleteAccount),
            )
          }
          disabled={session.pending}
          variant="secondary"
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: spacing.xl,
  },
  header: {
    alignItems: "center",
    gap: spacing.sm,
  },
  name: {
    ...typography.title,
    textAlign: "center",
  },
  email: {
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
