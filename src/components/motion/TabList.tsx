import { ReactNode } from "react";
import { Platform, StyleSheet } from "react-native";
import Animated from "react-native-reanimated";

import type { TabName } from "./activeTab";
import { useTabEnter } from "./useTabEnter";

type TabListProps = {
  tab: TabName;
  children: (style: ReturnType<typeof useTabEnter> | undefined) => ReactNode;
};

// Entrada de aba para telas com FlatList. No iOS o estilo vai na própria lista, que precisa continuar sendo o
// primeiro filho da tela por causa do título grande. Na web a FlatList ignora o estilo animado, então embrulha.
export function TabList({ tab, children }: TabListProps) {
  const enter = useTabEnter(tab);

  if (Platform.OS === "ios") return children(enter);
  return <Animated.View style={[styles.fill, enter]}>{children(undefined)}</Animated.View>;
}

const styles = StyleSheet.create({
  fill: {
    flex: 1,
  },
});
