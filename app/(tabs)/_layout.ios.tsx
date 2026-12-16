import { useSegments } from "expo-router";
import { NativeTabs } from "expo-router/native-tabs";
import { useEffect } from "react";

import { setActiveTab } from "@/src/components/motion/activeTab";
import { useI18n } from "@/src/i18n/LanguageProvider";
import { useTheme } from "@/src/theme/useTheme";

// Barra do sistema (Liquid Glass no iOS 26+), com a animação dele. Só a cor do item ativo é configurável.
export default function TabLayout() {
  const theme = useTheme();
  const { t } = useI18n();
  const [group, tab] = useSegments() as string[];

  // numa tela interna os segmentos não são de aba, e a última continua valendo
  useEffect(() => {
    if (group === "(tabs)" && tab) setActiveTab(tab);
  }, [group, tab]);

  return (
    <NativeTabs tintColor={theme.accentText}>
      <NativeTabs.Trigger name="(catalog)">
        <NativeTabs.Trigger.Label>{t.tabs.catalog}</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf={{ default: "car", selected: "car.fill" }} />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="(builds)">
        <NativeTabs.Trigger.Label>{t.tabs.builds}</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          sf={{ default: "wrench.and.screwdriver", selected: "wrench.and.screwdriver.fill" }}
        />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="(assistant)">
        <NativeTabs.Trigger.Label>{t.tabs.assistant}</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          sf={{ default: "bubble.left.and.bubble.right", selected: "bubble.left.and.bubble.right.fill" }}
        />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="(settings)">
        <NativeTabs.Trigger.Label>{t.tabs.settings}</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf={{ default: "gearshape", selected: "gearshape.fill" }} />
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
