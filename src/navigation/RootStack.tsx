import { Stack } from "expo-router/js-stack";
import { getFocusedRouteNameFromRoute } from "expo-router/react-navigation";
import { Platform, StyleSheet } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";

import { useTheme } from "@/src/theme/useTheme";
import { PageSlide } from "./PageSlide";
import { useRootScreenOptions } from "./useRootScreenOptions";
import { fitToWindow, useStackTransition } from "./useStackTransition";

type TabsRoute = Parameters<typeof getFocusedRouteNameFromRoute>[0];

// Android e web: pilha em JavaScript, com as transições do app. O iOS usa a nativa, em RootStack.ios.tsx.
export function RootStack() {
  const transition = useStackTransition();
  const options = useRootScreenOptions();
  const theme = useTheme();
  // na web o header das telas internas tem a mesma cor do das tabs, que é a da faixa do topo
  const webHeader = Platform.OS === "web" ? { headerStyle: { backgroundColor: theme.background } } : null;

  return (
    <GestureHandlerRootView style={styles.root}>
      <Stack
        screenOptions={{ ...transition, ...webHeader }}
        screenLayout={({ children, route }) =>
          // as tabs são a base e a conta é uma folha com animação própria
          route.name === "(tabs)" || route.name === "account" ? (
            children
          ) : (
            <PageSlide>{children}</PageSlide>
          )
        }
      >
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
            cardStyle: { ...fitToWindow, backgroundColor: "transparent" },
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
