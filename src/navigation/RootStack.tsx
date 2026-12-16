import { Stack } from "expo-router/js-stack";
import { getFocusedRouteNameFromRoute } from "expo-router/react-navigation";
import { StyleSheet } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";

import { useRootScreenOptions } from "./useRootScreenOptions";
import { useStackTransition } from "./useStackTransition";

type TabsRoute = Parameters<typeof getFocusedRouteNameFromRoute>[0];

// Android e web: pilha em JavaScript, com as transições do app. O iOS usa a nativa, em RootStack.ios.tsx.
export function RootStack() {
  const transition = useStackTransition();
  const options = useRootScreenOptions();

  return (
    <GestureHandlerRootView style={styles.root}>
      <Stack screenOptions={transition}>
        <Stack.Screen
          name="(tabs)"
          options={({ route }: { route: TabsRoute }) => options.tabs(getFocusedRouteNameFromRoute(route))}
        />
        <Stack.Screen name="carDetails" options={options.carDetails} />
        <Stack.Screen
          name="account"
          // a folha anima sozinha sobre a tela de baixo
          options={{
            ...options.account,
            presentation: "transparentModal",
            headerShown: false,
            animation: "none",
            cardStyle: { backgroundColor: "transparent" },
          }}
        />
      </Stack>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
});
