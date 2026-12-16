import { Stack } from "expo-router";

import { useI18n } from "@/src/i18n/LanguageProvider";
import { useTabStackOptions } from "@/src/navigation/useTabStackOptions";

export default function SettingsLayout() {
  const options = useTabStackOptions();
  const { t } = useI18n();

  return (
    <Stack screenOptions={options}>
      <Stack.Screen name="settings" options={{ title: t.tabs.settings }} />
    </Stack>
  );
}
