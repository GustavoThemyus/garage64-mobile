import Constants from "expo-constants";
import { StyleSheet, Text, View } from "react-native";
import Animated from "react-native-reanimated";

import { InfoRow } from "@/src/components/detail/InfoRow";
import { SectionCard } from "@/src/components/detail/SectionCard";
import { LinkRow } from "@/src/components/LinkRow";
import { OptionCardGroup } from "@/src/components/OptionCardGroup";
import { SegmentedControl } from "@/src/components/SegmentedControl";
import { useTabBarPadding } from "@/src/components/TabBar";
import { CREATOR, LINKS } from "@/src/data/creator";
import { useTabEnter } from "@/src/components/motion/useTabEnter";
import { useI18n } from "@/src/i18n/LanguageProvider";
import { Language } from "@/src/i18n/language";
import { ThemePreference } from "@/src/theme/ThemeProvider";
import { spacing, typography } from "@/src/theme/tokens";
import { useTheme, useThemeController } from "@/src/theme/useTheme";

const THEMES: ThemePreference[] = ["system", "light", "dark"];

const LANGUAGE_OPTIONS: { id: Language; label: string }[] = [
  { id: "pt", label: "PT" },
  { id: "en", label: "EN" },
];

export default function SettingsScreen() {
  const theme = useTheme();
  const { preference, setPreference } = useThemeController();
  const { t, language, setLanguage } = useI18n();
  const enter = useTabEnter("(settings)");
  const barPadding = useTabBarPadding();
  const version = Constants.expoConfig?.version ?? "1.0.0";

  return (
    <Animated.ScrollView
      style={[{ backgroundColor: theme.background }, enter]}
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={[styles.content, { paddingBottom: barPadding + spacing.lg }]}
    >
      <SectionCard title={t.settings.language}>
        <View style={styles.control}>
          <SegmentedControl options={LANGUAGE_OPTIONS} value={language} onChange={setLanguage} />
        </View>
      </SectionCard>

      <OptionCardGroup
        title={t.settings.theme}
        options={THEMES.map((id) => ({ id, ...t.settings.themes[id] }))}
        value={preference}
        onChange={setPreference}
      />

      <SectionCard title={t.settings.aboutProject}>
        <Text style={[styles.paragraph, { color: theme.textPrimary }]}>
          {t.settings.description}
        </Text>
        <Text style={[styles.paragraph, { color: theme.textSecondary }]}>
          {t.settings.disclaimer}
        </Text>
        <InfoRow label={t.settings.version} value={version} isLast />
      </SectionCard>

      <SectionCard title={t.settings.aboutCreator}>
        <Text style={[styles.name, { color: theme.textPrimary }]}>
          {CREATOR.name}
        </Text>
        <Text style={[styles.paragraph, { color: theme.textSecondary }]}>
          {t.settings.bio}
        </Text>
      </SectionCard>

      <SectionCard title={t.settings.links}>
        {LINKS.map((link, index) => (
          <LinkRow
            key={link.id}
            label={t.settings.linkLabels[link.id]}
            url={link.url}
            isLast={index === LINKS.length - 1}
          />
        ))}
      </SectionCard>
    </Animated.ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: spacing.lg,
    gap: spacing.xl,
  },
  control: {
    paddingVertical: spacing.md,
  },
  paragraph: {
    ...typography.body,
    lineHeight: 25,
    paddingVertical: spacing.sm,
  },
  name: {
    ...typography.headline,
    paddingTop: spacing.md,
  },
});
