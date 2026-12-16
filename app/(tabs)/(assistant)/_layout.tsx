import { Stack } from "expo-router";

import { useI18n } from "@/src/i18n/LanguageProvider";
import { useTabStackOptions } from "@/src/navigation/useTabStackOptions";

export default function AssistantLayout() {
  const options = useTabStackOptions();
  const { t } = useI18n();

  return (
    <Stack screenOptions={options}>
      <Stack.Screen
        name="assistant"
        options={{ title: t.tabs.assistant, headerLargeTitle: false }}
      />
    </Stack>
  );
}
