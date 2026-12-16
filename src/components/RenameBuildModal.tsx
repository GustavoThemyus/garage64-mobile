import { useEffect, useState } from "react";
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

import { BottomSheet } from "@/src/components/BottomSheet";
import { useI18n } from "@/src/i18n/LanguageProvider";
import { radius, spacing, typography } from "@/src/theme/tokens";
import { useTheme } from "@/src/theme/useTheme";

type RenameBuildModalProps = {
  visible: boolean;
  currentName: string;
  onSave: (name: string) => void;
  onClose: () => void;
};

// Alert.prompt só existe no iOS; este modal funciona nas três plataformas.
export function RenameBuildModal({
  visible,
  currentName,
  onSave,
  onClose,
}: RenameBuildModalProps) {
  const theme = useTheme();
  const { t } = useI18n();
  const [name, setName] = useState(currentName);

  useEffect(() => {
    if (visible) setName(currentName);
  }, [visible, currentName]);

  const canSave = name.trim().length > 0;

  return (
    <BottomSheet visible={visible} onClose={onClose}>
        <View style={styles.card}>
          <Text style={[styles.title, { color: theme.textPrimary }]}>
            {t.builds.renameTitle}
          </Text>
          <TextInput
            value={name}
            onChangeText={setName}
            autoFocus
            selectTextOnFocus
            maxLength={60}
            returnKeyType="done"
            onSubmitEditing={() => canSave && onSave(name)}
            accessibilityLabel={t.configurator.buildName}
            placeholderTextColor={theme.textSecondary}
            style={[
              styles.input,
              { backgroundColor: theme.surfaceElevated, color: theme.textPrimary },
            ]}
          />
          <View style={styles.actions}>
            <Pressable onPress={onClose} accessibilityRole="button">
              <Text style={[styles.action, { color: theme.textSecondary }]}>
                {t.common.cancel}
              </Text>
            </Pressable>
            <Pressable
              onPress={() => onSave(name)}
              disabled={!canSave}
              accessibilityRole="button"
              style={{ opacity: canSave ? 1 : 0.4 }}
            >
              <Text style={[styles.action, { color: theme.accentText }]}>{t.common.save}</Text>
            </Pressable>
          </View>
        </View>
    </BottomSheet>
  );
}

const styles = StyleSheet.create({
  card: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    gap: spacing.lg,
  },
  title: {
    ...typography.headline,
    fontSize: 20,
  },
  input: {
    ...typography.body,
    borderRadius: radius.md,
    borderCurve: "continuous",
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    minHeight: 46,
  },
  actions: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: spacing.xl,
  },
  action: {
    ...typography.headline,
  },
});
