import { Stack } from "expo-router";
import { getFocusedRouteNameFromRoute } from "expo-router/react-navigation";

import { useRootScreenOptions } from "./useRootScreenOptions";

// Pilha nativa: transições, gesto de voltar, botões de vidro e folha modal do sistema.
export function RootStack() {
  const options = useRootScreenOptions();

  return (
    <Stack>
      <Stack.Screen
        name="(tabs)"
        options={({ route }) => options.tabs(getFocusedRouteNameFromRoute(route))}
      />
      <Stack.Screen name="carDetails" options={options.carDetails} />
      <Stack.Screen name="account" options={{ ...options.account, presentation: "modal" }} />
    </Stack>
  );
}
