import { Tabs } from "expo-router/js-tabs";

import { TabBar } from "@/src/components/TabBar";

// Barra própria em todas as plataformas: a nativa não permite desenhar a pílula que desliza.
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
