import { Tabs } from "expo-router/js-tabs";

import { TabBar } from "@/src/components/TabBar";

// Android e web: barra própria. O iOS usa a nativa, em _layout.ios.tsx.
export default function TabLayout() {
  return (
    <Tabs tabBar={(props) => <TabBar {...props} />} screenOptions={{ headerShown: false }}>
      <Tabs.Screen name="(catalog)" />
      <Tabs.Screen name="(builds)" />
      <Tabs.Screen name="(assistant)" />
      <Tabs.Screen name="(settings)" />
    </Tabs>
  );
}
